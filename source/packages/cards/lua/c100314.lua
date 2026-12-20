--확격보 · 스카이블루 A(어웨이크드)
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--레벨 3 튜너 + 튜너 이외의 싱크로 몬스터 1장 이상
	Synchro.AddProcedure(c,s.tfilter,1,1,s.ntfilter,1,99)
	Pendulum.AddProcedure(c,false)
	--펜듈럼 ①: 자신/상대 메인 페이즈에 이 카드를 파괴하고, 자신 몬스터 1장은 턴 종료시까지 다른 카드 효과를 받지 않고 릴리스할 수 없음
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetType(EFFECT_TYPE_QUICK_O)
	p1:SetCode(EVENT_FREE_CHAIN)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END)
	p1:SetCondition(function() return Duel.IsMainPhase() end)
	p1:SetCost(function(e,tp,eg,ep,ev,re,r,rp,chk)
		local h=e:GetHandler()
		if chk==0 then return true end
		Duel.Destroy(h,REASON_COST)
	end)
	p1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk) if chk==0 then return Duel.IsExistingMatchingCard(Card.IsFaceup,tp,LOCATION_MZONE,0,1,nil) end end)
	p1:SetOperation(s.protop)
	c:RegisterEffect(p1)
	--① 자신 필드의 다른 "확격보" 카드는 제외되지 않으며, 다른 "확격보" 몬스터 공격력/수비력 +700
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetCode(EFFECT_CANNOT_REMOVE)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(1,1)
	e1:SetTarget(function(e,tc) return tc~=e:GetHandler() and tc:IsOnField() and tc:IsControler(e:GetHandlerPlayer()) and tc:IsSetCard(SET_HGB) end)
	c:RegisterEffect(e1)
	local e1a=Effect.CreateEffect(c)
	e1a:SetType(EFFECT_TYPE_FIELD)
	e1a:SetCode(EFFECT_UPDATE_ATTACK)
	e1a:SetRange(LOCATION_MZONE)
	e1a:SetTargetRange(LOCATION_MZONE,0)
	e1a:SetTarget(function(e,tc) return tc~=e:GetHandler() and tc:IsSetCard(SET_HGB) end)
	e1a:SetValue(700)
	c:RegisterEffect(e1a)
	local e1d=e1a:Clone()
	e1d:SetCode(EFFECT_UPDATE_DEFENSE)
	c:RegisterEffect(e1d)
	--② 표시 형식을 변경하고 덱에서 "확격보" 함정 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_POSITION+CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
	--③ 이 카드와 다른 "확격보" 몬스터가 있으면: "확격보" 속공 마법/함정을 세트한 턴에, 패에서도 발동 가능
	for _,code in ipairs({EFFECT_TRAP_ACT_IN_SET_TURN,EFFECT_QP_ACT_IN_SET_TURN}) do
		local e3=Effect.CreateEffect(c)
		e3:SetType(EFFECT_TYPE_FIELD)
		e3:SetCode(code)
		e3:SetRange(LOCATION_MZONE)
		e3:SetTargetRange(LOCATION_SZONE,0)
		e3:SetCondition(s.actcon)
		e3:SetTarget(function(e,tc) return tc:IsSetCard(SET_HGB) end)
		c:RegisterEffect(e3)
	end
	for _,code in ipairs({EFFECT_TRAP_ACT_IN_HAND,EFFECT_QP_ACT_IN_NTPHAND}) do
		local e4=Effect.CreateEffect(c)
		e4:SetType(EFFECT_TYPE_FIELD)
		e4:SetCode(code)
		e4:SetRange(LOCATION_MZONE)
		e4:SetTargetRange(LOCATION_HAND,0)
		e4:SetCondition(s.actcon)
		e4:SetTarget(function(e,tc) return tc:IsSetCard(SET_HGB) end)
		c:RegisterEffect(e4)
	end
	--④ 다른 "확격보" 몬스터의 "자신 메인 페이즈에 발동할 수 있다" 효과를 상대 메인 페이즈에도: 각 카드 스크립트의 Orika.AddAwakenedQuick
	--⑤ 링크 소재로서 필드에서 보내졌을 경우: 엑스트라 덱(앞면) 대신 자신의 펜듈럼 존에 놓는다
	local e5=Effect.CreateEffect(c)
	e5:SetDescription(aux.Stringid(id,2))
	e5:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_F)
	e5:SetProperty(EFFECT_FLAG_DELAY)
	e5:SetCode(EVENT_BE_MATERIAL)
	e5:SetCondition(function(e,tp,eg,ep,ev,re,r,rp)
		local h=e:GetHandler()
		return r&REASON_LINK~=0 and h:IsPreviousLocation(LOCATION_MZONE) and h:IsLocation(LOCATION_EXTRA) and h:IsFaceup()
			and (Duel.CheckLocation(tp,LOCATION_PZONE,0) or Duel.CheckLocation(tp,LOCATION_PZONE,1))
	end)
	e5:SetOperation(function(e,tp)
		local h=e:GetHandler()
		if h:IsLocation(LOCATION_EXTRA) and h:IsFaceup() and (Duel.CheckLocation(tp,LOCATION_PZONE,0) or Duel.CheckLocation(tp,LOCATION_PZONE,1)) then
			Duel.MoveToField(h,tp,tp,LOCATION_PZONE,POS_FACEUP,true)
		end
	end)
	c:RegisterEffect(e5)
end
function s.tfilter(c,sc,st,tp) return c:IsLevel(3) end
function s.ntfilter(c,sc,st,tp) return c:IsType(TYPE_SYNCHRO,sc,st,tp) end
function s.actcon(e)
	local tp=e:GetHandlerPlayer()
	return Duel.IsExistingMatchingCard(function(x) return x:IsFaceup() and x:IsSetCard(SET_HGB) end,tp,LOCATION_MZONE,0,1,e:GetHandler())
end
function s.protop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_APPLYTO)
	local tc=Duel.SelectMatchingCard(tp,Card.IsFaceup,tp,LOCATION_MZONE,0,1,1,nil):GetFirst()
	if not tc then return end
	Duel.HintSelection(tc)
	local e1=Effect.CreateEffect(e:GetHandler())
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CLIENT_HINT)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCode(EFFECT_IMMUNE_EFFECT)
	e1:SetValue(function(ef,te) return te:GetHandler()~=ef:GetHandler() end)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD+RESET_PHASE+PHASE_END)
	tc:RegisterEffect(e1)
	for _,code in ipairs({EFFECT_UNRELEASABLE_SUM,EFFECT_UNRELEASABLE_NONSUM}) do
		local e2=Effect.CreateEffect(e:GetHandler())
		e2:SetType(EFFECT_TYPE_SINGLE)
		e2:SetCode(code)
		e2:SetValue(1)
		e2:SetReset(RESET_EVENT+RESETS_STANDARD+RESET_PHASE+PHASE_END)
		tc:RegisterEffect(e2)
	end
end
function s.thfilter(c) return c:IsSetCard(SET_HGB) and c:IsTrap() and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return e:GetHandler():IsCanChangePosition() and Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_POSITION,e:GetHandler(),1,0,0)
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if c:IsRelateToEffect(e) and c:IsFaceup() then
		Duel.ChangePosition(c,POS_FACEUP_DEFENSE,POS_FACEUP_DEFENSE,POS_FACEUP_ATTACK,POS_FACEUP_ATTACK)
	end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
