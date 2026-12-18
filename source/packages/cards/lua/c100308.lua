--확격보 연구소
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e0=Effect.CreateEffect(c)
	e0:SetDescription(aux.Stringid(id,0))
	e0:SetType(EFFECT_TYPE_ACTIVATE)
	e0:SetCode(EVENT_FREE_CHAIN)
	c:RegisterEffect(e0)
	--① 자신 필드에 "확격보" 몬스터: 상대가 효과를 발동했을 때 LP 200 회복
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_CHAINING)
	e1:SetRange(LOCATION_FZONE)
	e1:SetCondition(function(e,tp,eg,ep,ev,re,r,rp)
		return rp==1-tp and Duel.IsExistingMatchingCard(function(x) return x:IsFaceup() and x:IsSetCard(SET_HGB) end,tp,LOCATION_MZONE,0,1,nil)
	end)
	e1:SetOperation(function(e,tp)
		Duel.Hint(HINT_CARD,0,id)
		Duel.Recover(tp,200,REASON_EFFECT)
	end)
	c:RegisterEffect(e1)
	--② 묘지의 이 카드를 제외: 덱에서 "확격보" 마법/함정을 세트하거나 패에
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_GRAVE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCost(Orika.BanishSelfCost)
	e2:SetTarget(s.tg)
	e2:SetOperation(s.op)
	c:RegisterEffect(e2)
	--③ 자신 필드의 몬스터는 전투로 파괴되지 않음
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_INDESTRUCTABLE_BATTLE)
	e3:SetRange(LOCATION_FZONE)
	e3:SetTargetRange(LOCATION_MZONE,0)
	e3:SetValue(1)
	c:RegisterEffect(e3)
end
function s.filter(c) return c:IsSetCard(SET_HGB) and c:IsSpellTrap() and (c:IsAbleToHand() or c:IsSSetable()) end
function s.tg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.filter,tp,LOCATION_DECK,0,1,nil) end
end
function s.op(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SELECT)
	local tc=Duel.SelectMatchingCard(tp,s.filter,tp,LOCATION_DECK,0,1,1,nil):GetFirst()
	if not tc then return end
	local canset=tc:IsSSetable() and (tc:IsFieldSpell() or Duel.GetLocationCount(tp,LOCATION_SZONE)>0)
	local op=Duel.SelectEffect(tp,{canset,aux.Stringid(id,2)},{tc:IsAbleToHand(),aux.Stringid(id,3)})
	if op==1 then
		Duel.SSet(tp,tc)
	elseif op==2 then
		Duel.SendtoHand(tc,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,tc)
	end
end
