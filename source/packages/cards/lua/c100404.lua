--벨 (공용): 묘지의 카드를 패/덱/엑스트라 덱에 넣기, 묘지의 몬스터 특수 소환, 묘지의 카드 제외를 포함하는 효과가 발동했을 때, 패에서 버리고 그 발동 무효
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_NEGATE)
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_CHAINING)
	e1:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,id)
	e1:SetCondition(s.negcon)
	e1:SetCost(s.negcost)
	e1:SetTarget(s.negtg)
	e1:SetOperation(s.negop)
	c:RegisterEffect(e1)
end
function s.has(ev,cat,loc)
	local ex,g,gc,dp,dv=Duel.GetOperationInfo(ev,cat)
	if ex and ((dv and (dv&loc)~=0) or (g and g:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	if Duel.GetPossibleOperationInfo then
		local ex2,g2,gc2,dp2,dv2=Duel.GetPossibleOperationInfo(ev,cat)
		if ex2 and ((dv2 and (dv2&loc)~=0) or (g2 and g2:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	end
	return false
end
function s.negcon(e,tp,eg,ep,ev,re,r,rp)
	if e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) or not Duel.IsChainNegatable(ev) then return false end
	local G=LOCATION_GRAVE
	return s.has(ev,CATEGORY_TOHAND,G) or s.has(ev,CATEGORY_TODECK,G) or s.has(ev,CATEGORY_TOEXTRA,G)
		or s.has(ev,CATEGORY_SPECIAL_SUMMON,G) or s.has(ev,CATEGORY_REMOVE,G) or s.has(ev,CATEGORY_LEAVE_GRAVE,G)
		or re:IsHasCategory(CATEGORY_LEAVE_GRAVE)
end
function s.negcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() end
	Duel.SendtoGrave(c,REASON_COST+REASON_DISCARD)
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	Duel.NegateActivation(ev)
end
