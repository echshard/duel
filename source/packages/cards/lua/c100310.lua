--확보하고, 격리하고, 보호하라!
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 메인 페이즈: 패의 카드명이 다른 "확격보" 몬스터를 4장까지 공개, 수에 따라 적용 (확정: 비누적)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_RECOVER)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e1:SetHintTiming(0,TIMING_MAIN_END)
	e1:SetCountLimit(1,id)
	e1:SetCondition(function() return Duel.IsMainPhase() end)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.revfilter(c) return c:IsSetCard(SET_HGB) and c:IsMonster() and not c:IsPublic() end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then
		local ct=e:GetLabel()
		if ct==2 then return chkc:IsOnField() end
		if ct==3 then return chkc:IsOnField() and chkc:IsAbleToRemove() end
		return false
	end
	local g=Duel.GetMatchingGroup(s.revfilter,tp,LOCATION_HAND,0,nil)
	if chk==0 then return #g>0 end
	local sg=aux.SelectUnselectGroup(g,e,tp,1,4,aux.dncheck,1,tp,HINTMSG_CONFIRM)
	Duel.ConfirmCards(1-tp,sg)
	Duel.ShuffleHand(tp)
	local ct=#sg
	e:SetLabel(ct)
	local c=e:GetHandler()
	Duel.SetOperationInfo(0,CATEGORY_RECOVER,nil,0,tp,1000)
	if ct==2 and Duel.IsExistingTarget(nil,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,c) then
		e:SetCategory(CATEGORY_RECOVER+CATEGORY_DESTROY)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
		local tg=Duel.SelectTarget(tp,nil,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,1,c)
		Duel.SetOperationInfo(0,CATEGORY_DESTROY,tg,1,0,0)
	elseif ct==3 and Duel.IsExistingTarget(Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,c) then
		e:SetCategory(CATEGORY_RECOVER+CATEGORY_REMOVE)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
		local tg=Duel.SelectTarget(tp,Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,1,c)
		Duel.SetOperationInfo(0,CATEGORY_REMOVE,tg,1,0,0)
	elseif ct==4 then
		e:SetCategory(CATEGORY_RECOVER+CATEGORY_DESTROY)
		local dg=Duel.GetFieldGroup(tp,0,LOCATION_ONFIELD)
		Duel.SetOperationInfo(0,CATEGORY_DESTROY,dg,#dg,0,0)
	else
		e:SetCategory(CATEGORY_RECOVER)
	end
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local ct=e:GetLabel()
	Duel.Recover(tp,1000,REASON_EFFECT)
	if ct==2 or ct==3 then
		local tc=Duel.GetFirstTarget()
		if tc and tc:IsRelateToEffect(e) then
			Duel.BreakEffect()
			if ct==2 then Duel.Destroy(tc,REASON_EFFECT) else Duel.Remove(tc,POS_FACEUP,REASON_EFFECT) end
		end
	elseif ct==4 then
		local dg=Duel.GetFieldGroup(tp,0,LOCATION_ONFIELD)
		if #dg>0 then
			Duel.BreakEffect()
			Duel.Destroy(dg,REASON_EFFECT)
		end
	end
end
