--스카이블루 (공용): 덱에서 패에 넣기 / 덱에서 특수 소환 / 덱에서 묘지로 보내기를 포함하는 효과가 발동했을 때, 패에서 버리고 그 효과 무효
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DISABLE)
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_CHAINING)
	e1:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,id)
	e1:SetCondition(s.discon)
	e1:SetCost(s.discost)
	e1:SetTarget(s.distg)
	e1:SetOperation(s.disop)
	c:RegisterEffect(e1)
end
--그 체인의 효과 정보에 "loc에서 cat"이 들어 있는가
function s.has(ev,cat,loc)
	local ex,g,gc,dp,dv=Duel.GetOperationInfo(ev,cat)
	if ex and ((dv and (dv&loc)~=0) or (g and g:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	if Duel.GetPossibleOperationInfo then
		local ex2,g2,gc2,dp2,dv2=Duel.GetPossibleOperationInfo(ev,cat)
		if ex2 and ((dv2 and (dv2&loc)~=0) or (g2 and g2:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	end
	return false
end
function s.discon(e,tp,eg,ep,ev,re,r,rp)
	if e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) or not Duel.IsChainDisablable(ev) then return false end
	if re:IsHasCategory(CATEGORY_SEARCH) or re:IsHasCategory(CATEGORY_DECKDES) or re:IsHasCategory(CATEGORY_DRAW) then return true end
	return s.has(ev,CATEGORY_TOHAND,LOCATION_DECK) or s.has(ev,CATEGORY_SPECIAL_SUMMON,LOCATION_DECK) or s.has(ev,CATEGORY_TOGRAVE,LOCATION_DECK)
end
function s.discost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() end
	Duel.SendtoGrave(c,REASON_COST+REASON_DISCARD)
end
function s.distg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_DISABLE,eg,1,0,0)
end
function s.disop(e,tp,eg,ep,ev,re,r,rp)
	Duel.NegateEffect(ev)
end
