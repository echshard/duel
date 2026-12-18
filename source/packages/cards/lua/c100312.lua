--확격보 · 스카이블루 BA(밸런스)
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--링크 2 몬스터 + 레벨 12 싱크로 몬스터 + 랭크 9 엑시즈 몬스터 + 몬스터 1장 이상
	Link.AddProcedure(c,nil,4,99,s.lcheck)
	--① 필드에 1장밖에 존재할 수 없음
	c:SetUniqueOnField(1,1,id)
	--② 링크 소환 성공: 묘지의 "확격보" 몬스터를 가능한 만큼 특수 소환
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,0))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_SPSUMMON_SUCCESS)
	e2:SetCountLimit(1,{id,0})
	e2:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_LINK) end)
	e2:SetTarget(s.sptg)
	e2:SetOperation(s.spop)
	c:RegisterEffect(e2)
	--③ 다른 "확격보" 몬스터의 공격력+수비력 합계만큼 공격력 상승 (링크 몬스터 수비력은 세지 않음)
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_SINGLE)
	e3:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCode(EFFECT_UPDATE_ATTACK)
	e3:SetValue(s.atkval)
	c:RegisterEffect(e3)
	--④ 1턴에 2번, 상대 효과 발동시: 자신 "확격보" 몬스터를 릴리스하고 발동 무효, 파괴
	local e4=Effect.CreateEffect(c)
	e4:SetDescription(aux.Stringid(id,1))
	e4:SetCategory(CATEGORY_NEGATE+CATEGORY_DESTROY)
	e4:SetType(EFFECT_TYPE_QUICK_O)
	e4:SetCode(EVENT_CHAINING)
	e4:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e4:SetRange(LOCATION_MZONE)
	e4:SetCountLimit(2)
	e4:SetCondition(function(e,tp,eg,ep,ev,re,r,rp) return rp==1-tp and Duel.IsChainNegatable(ev) and not e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) end)
	e4:SetCost(s.negcost)
	e4:SetTarget(s.negtg)
	e4:SetOperation(s.negop)
	c:RegisterEffect(e4)
end
function s.lcheck(g,lc,sumtype,tp)
	return g:IsExists(function(x) return x:IsType(TYPE_LINK,lc,sumtype,tp) and x:IsLink(2) end,1,nil)
		and g:IsExists(function(x) return x:IsType(TYPE_SYNCHRO,lc,sumtype,tp) and x:IsLevel(12) end,1,nil)
		and g:IsExists(function(x) return x:IsType(TYPE_XYZ,lc,sumtype,tp) and x:IsRank(9) end,1,nil)
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_HGB) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local ft=(Duel.GetLocationCount(tp,LOCATION_MZONE))
	if ft<=0 then return end
	if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then ft=1 end
	local g=Duel.GetMatchingGroup(aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE,0,nil,e,tp)
	if #g==0 then return end
	local n=math.min(ft,#g)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local sg=g:Select(tp,n,n,nil)
	Duel.SpecialSummon(sg,0,tp,tp,false,false,POS_FACEUP)
end
function s.atkval(e,c)
	local g=Duel.GetMatchingGroup(function(x) return x:IsFaceup() and x:IsSetCard(SET_HGB) end,0,LOCATION_MZONE,LOCATION_MZONE,c)
	local sum=0
	for tc in g:Iter() do
		sum=sum+math.max(tc:GetAttack(),0)
		if not tc:IsType(TYPE_LINK) then sum=sum+math.max(tc:GetDefense(),0) end
	end
	return sum
end
function s.relfilter(c) return c:IsSetCard(SET_HGB) end
function s.negcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local f=function(x) return x:IsFaceup() and s.relfilter(x) end
	if chk==0 then return Duel.IsExistingMatchingCard(f,tp,LOCATION_MZONE,0,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RELEASE)
	local g=Duel.SelectMatchingCard(tp,f,tp,LOCATION_MZONE,0,1,1,nil)
	Duel.Release(g,REASON_COST)
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
	if re:GetHandler():IsDestructable() and re:GetHandler():IsRelateToEffect(re) then Duel.SetOperationInfo(0,CATEGORY_DESTROY,eg,1,0,0) end
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.NegateActivation(ev) and re:GetHandler():IsRelateToEffect(re) then Duel.Destroy(eg,REASON_EFFECT) end
end
