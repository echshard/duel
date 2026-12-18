--바이오 코어 H
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 소환 성공: LP 500 회복
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_RECOVER)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SUMMON_SUCCESS)
	e1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return true end
		Duel.SetTargetPlayer(tp)
		Duel.SetTargetParam(500)
		Duel.SetOperationInfo(0,CATEGORY_RECOVER,nil,0,tp,500)
	end)
	e1:SetOperation(function(e,tp)
		local p,d=Duel.GetChainInfo(0,CHAININFO_TARGET_PLAYER,CHAININFO_TARGET_PARAM)
		Duel.Recover(p,d,REASON_EFFECT)
	end)
	c:RegisterEffect(e1)
	local e1b=e1:Clone()
	e1b:SetCode(EVENT_SPSUMMON_SUCCESS)
	c:RegisterEffect(e1b)
	--② 장착 중: 이 카드를 특수 소환하고 상대 앞면 카드를 "코어" 몬스터 수까지 효과 무효
	Orika.AddEquippedSummon(c,aux.Stringid(id,1),CATEGORY_DISABLE,{id,1},function(e,tp,h)
		local ct=Duel.GetMatchingGroupCount(function(x) return x:IsFaceup() and x:IsSetCard(SET_CORE) end,tp,LOCATION_MZONE,0,nil)
		local g=Duel.GetMatchingGroup(Card.IsNegatable,tp,0,LOCATION_ONFIELD,nil)
		if ct==0 or #g==0 then return end
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_NEGATE)
		local sg=g:Select(tp,1,ct,nil)
		Duel.HintSelection(sg)
		for tc in sg:Iter() do Orika.NegateCard(h,tc) end
	end)
end
