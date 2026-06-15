from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api import deps
from app.core.database import get_db
from app.models.user import User
from app.models.lead import Lead
from app.models.conversation import Conversation
from app.models.ai_analysis import AIAnalysis
from app.models.activity import Activity
from app.schemas.ai_analysis import AIAnalysisOut
from app.services.gemini_service import gemini_service

router = APIRouter()

@router.post("/generate-followup/{lead_id}")
def generate_followup(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Generates an AI follow-up text recommendation.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
        
    # Get previous conversation logs
    conversations = db.query(Conversation).filter(
        Conversation.lead_id == lead_id
    ).order_by(Conversation.timestamp.asc()).all()
    
    conv_list = [{"sender": c.sender, "message": c.message} for c in conversations]
    
    followup_msg = gemini_service.generate_followup(
        lead_name=lead.name,
        status=lead.status,
        previous_messages=conv_list
    )
    
    # Log activity
    activity = Activity(
        lead_id=lead_id,
        action="AI follow-up generated"
    )
    db.add(activity)
    db.commit()
    
    return {"followup_message": followup_msg}

@router.post("/summarize/{lead_id}", response_model=AIAnalysisOut)
def summarize_conversations(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Summarizes conversation thread, runs sentiment analysis, and updates recommendations.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")

    conversations = db.query(Conversation).filter(
        Conversation.lead_id == lead_id
    ).order_by(Conversation.timestamp.asc()).all()
    
    if not conversations:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No conversation logs to summarize."
        )

    conv_list = [{"sender": c.sender, "message": c.message} for c in conversations]
    
    # 1. Summarization
    summary_data = gemini_service.summarize_conversation(conv_list)
    
    # 2. Sentiment analysis (run on last customer reply)
    customer_replies = [c.message for c in conversations if c.sender == "Lead"]
    sentiment = "Neutral"
    if customer_replies:
        sentiment = gemini_service.sentiment_analysis(customer_replies[-1])
        
    # Update AIAnalysis model
    ai_analysis = db.query(AIAnalysis).filter(AIAnalysis.lead_id == lead_id).first()
    if not ai_analysis:
        ai_analysis = AIAnalysis(
            lead_id=lead_id,
            score=lead.ai_analysis.score if lead.ai_analysis else 60
        )
        
    ai_analysis.summary = summary_data["summary"]
    ai_analysis.recommendations = summary_data["recommendations"]
    ai_analysis.sentiment = sentiment
    
    db.add(ai_analysis)
    
    # Save activity
    activity = Activity(
        lead_id=lead_id,
        action="AI sentiment & conversation summarization generated"
    )
    db.add(activity)
    
    db.commit()
    db.refresh(ai_analysis)
    return ai_analysis

@router.post("/re-score/{lead_id}", response_model=AIAnalysisOut)
def re_score_lead(
    lead_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
):
    """
    Manually triggers Gemini re-scoring of a lead based on status updates.
    """
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")

    ai_result = gemini_service.score_lead(
        name=lead.name,
        requirement=lead.requirement or "",
        interest=lead.interest or ""
    )

    ai_analysis = db.query(AIAnalysis).filter(AIAnalysis.lead_id == lead_id).first()
    if not ai_analysis:
        ai_analysis = AIAnalysis(lead_id=lead_id)
        
    ai_analysis.score = ai_result["score"]
    ai_analysis.summary = f"Updated evaluation: {ai_result['reason']}"
    
    lead.priority = ai_result["priority"]
    
    db.add(ai_analysis)
    db.add(lead)
    
    activity = Activity(
        lead_id=lead_id,
        action=f"AI Lead re-scored. New score: {ai_result['score']} ({ai_result['priority']})"
    )
    db.add(activity)
    db.commit()
    db.refresh(ai_analysis)
    return ai_analysis
