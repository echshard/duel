--확격보 · 차덕
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Synchro.AddProcedure(c,nil,1,1,Synchro.NonTuner(nil),1,99)
	Pendulum.AddProcedure(c,false)
	--펜듈럼 ①: 이 카드를 파괴하고 엑스트라 덱 앞면/펜듈럼 존의 카드 1장 특수 소환, 그 후 묘지 몬스터도 가능. 발동 후 "확격보"만 특수 소환
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetCategory(CATEGORY_DESTROY+CATEGORY_SPECIAL_SUMMON)
	p1:SetType(EFFECT_TYPE_IGNITION)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetTarget(s.ptg)
	p1:SetOperation(s.pop)
	c:RegisterEffect(p1)
	--① 싱크로 소환했을 경우: 묘지의 "확격보" 튜너를 수비 표시로 특수 소환 (확정: 강제)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,1))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_F)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,1})
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_SYNCHRO) end)
	e1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk) if chk==0 then return true end Duel.SetPossibleOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE) end)
	e1:SetOperation(s.tunerop)
	c:RegisterEffect(e1)
	--② 파괴되었을 경우: 이 카드를 자신의 펜듈럼 존에 놓는다 (1턴에 1번)
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,5))
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_F)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_DESTROYED)
	--② 1턴에 1번 (이미 썼으면 펜듈럼 몬스터 규칙대로 엑스트라 덱에 앞면으로 남는다)
	e2:SetCountLimit(1,{id,3})
	e2:SetCondition(function(e,tp) local h=e:GetHandler() return h:IsPreviousLocation(LOCATION_MZONE) and h:IsFaceup() and (Duel.CheckLocation(tp,LOCATION_PZONE,0) or Duel.CheckLocation(tp,LOCATION_PZONE,1)) end)
	e2:SetOperation(function(e,tp)
		local h=e:GetHandler()
		if h:IsRelateToEffect(e) and (Duel.CheckLocation(tp,LOCATION_PZONE,0) or Duel.CheckLocation(tp,LOCATION_PZONE,1)) then
			Duel.MoveToField(h,tp,tp,LOCATION_PZONE,POS_FACEUP,true)
		end
	end)
	c:RegisterEffect(e2)
	--③ 자신 몬스터 1장 파괴를 코스트로: 1장 드로우 또는 "확격보" 마법 서치
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetType(EFFECT_TYPE_IGNITION)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCountLimit(1,{id,2})
	e3:SetCost(s.ecost)
	e3:SetOperation(s.eop)
	c:RegisterEffect(e3)
	Orika.AddAwakenedQuick(c,e3)
end
function s.exfilter(c,e,tp)
	if not c:IsCanBeSpecialSummoned(e,0,tp,false,false) then return false end
	if c:IsLocation(LOCATION_EXTRA) then return c:IsFaceup() and Duel.GetLocationCountFromEx(tp,tp,nil,c)>0 end
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
end
function s.ptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	--특수 소환할 카드와 놓을 자리가 있어야 발동할 수 있다 (파괴된 이 카드는 엑스트라 덱 앞면으로 가서 대상이 될 수 있다)
	if chk==0 then return c:IsDestructable() and (Duel.IsExistingMatchingCard(s.exfilter,tp,LOCATION_EXTRA+LOCATION_PZONE,0,1,c,e,tp)
		or (Duel.GetLocationCountFromEx(tp,tp,nil,c)>0 and c:IsCanBeSpecialSummoned(e,0,tp,false,false))) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,c,1,0,0)
	Duel.SetPossibleOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_EXTRA+LOCATION_PZONE)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
	e1:SetCode(EFFECT_CANNOT_SPECIAL_SUMMON)
	e1:SetTargetRange(1,0)
	e1:SetTarget(function(_,sc) return not sc:IsSetCard(SET_HGB) end)
	e1:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e1,tp)
end
function s.pop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or Duel.Destroy(c,REASON_EFFECT)==0 then return end
	local g=Duel.GetMatchingGroup(s.exfilter,tp,LOCATION_EXTRA+LOCATION_PZONE,0,nil,e,tp)
	if #g==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=g:Select(tp,1,1,nil):GetFirst()
	if Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP)==0 then return end
	local gg=Duel.GetMatchingGroup(aux.NecroValleyFilter(function(x) return x:IsMonster() and x:IsCanBeSpecialSummoned(e,0,tp,false,false) end),tp,LOCATION_GRAVE,0,nil)
	if #gg>0 and Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.SelectYesNo(tp,aux.Stringid(id,4)) then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
		Duel.SpecialSummon(gg:Select(tp,1,1,nil),0,tp,tp,false,false,POS_FACEUP)
	end
end
function s.tunerfilter(c,e,tp) return c:IsSetCard(SET_HGB) and c:IsType(TYPE_TUNER) and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.tunerop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	local g=Duel.GetMatchingGroup(aux.NecroValleyFilter(s.tunerfilter),tp,LOCATION_GRAVE,0,nil,e,tp)
	if #g==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	Duel.SpecialSummon(g:Select(tp,1,1,nil),0,tp,tp,false,false,POS_FACEUP_DEFENSE)
end
function s.spellfilter(c) return c:IsSetCard(SET_HGB) and c:IsSpell() and c:IsAbleToHand() end
function s.ecost(e,tp,eg,ep,ev,re,r,rp,chk)
	local b1=Duel.IsPlayerCanDraw(tp,1)
	local b2=Duel.IsExistingMatchingCard(s.spellfilter,tp,LOCATION_DECK,0,1,nil)
	if chk==0 then return (b1 or b2) and Duel.IsExistingMatchingCard(nil,tp,LOCATION_MZONE,0,1,nil) end
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,2)},{b2,aux.Stringid(id,3)})
	e:SetLabel(op)
	if op==1 then e:SetCategory(CATEGORY_DRAW) else e:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,nil,tp,LOCATION_MZONE,0,1,1,nil)
	Duel.Destroy(g,REASON_COST)
end
function s.eop(e,tp,eg,ep,ev,re,r,rp)
	if e:GetLabel()==1 then
		Duel.Draw(tp,1,REASON_EFFECT)
	else
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local g=Duel.SelectMatchingCard(tp,s.spellfilter,tp,LOCATION_DECK,0,1,1,nil)
		if #g>0 then
			Duel.SendtoHand(g,nil,REASON_EFFECT)
			Duel.ConfirmCards(1-tp,g)
		end
	end
end
