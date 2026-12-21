--바이오 코어 ADH
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--카드명이 다른 "코어" 몬스터 × 3
	Fusion.AddProcMixN(c,true,true,s.ffilter,3)
	--자신 필드의 상기 카드를 묘지로 보내고 엑스트라 덱에서 특수 소환 (확정: 절차, 체인 불가, 1턴 1번)
	local cp=Fusion.CreateContactProc(c,s.contactfil,s.contactop)
	cp:SetDescription(aux.Stringid(id,0))
	cp:SetCountLimit(1,{id,0},EFFECT_COUNT_CODE_OATH)
	c:RegisterEffect(cp)
	local e4
	--융합 소환 및 위 방법으로만 특수 소환 (④ 자기 효과는 예외)
	local sc=Effect.CreateEffect(c)
	sc:SetType(EFFECT_TYPE_SINGLE)
	sc:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	sc:SetCode(EFFECT_SPSUMMON_CONDITION)
	sc:SetLabelObject(cp)
	sc:SetValue(function(e,se,sp,st)
		return (st&SUMMON_TYPE_FUSION)==SUMMON_TYPE_FUSION or se==e:GetLabelObject() or (e4 and se==e4)
	end)
	c:RegisterEffect(sc)
	--① 이 카드를 포함해 레벨 합계 12 이상 릴리스: 패에서 스카이블루 • BC 의식 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,1))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCountLimit(1,{id,1})
	e1:SetCost(s.ritcost)
	e1:SetTarget(s.rittg)
	e1:SetOperation(s.ritop)
	c:RegisterEffect(e1)
	--② 묘지의 이 카드를 제외: 필드의 의식 몬스터에 묘지의 "코어" 몬스터 3장까지 장착
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,2))
	e2:SetCategory(CATEGORY_EQUIP+CATEGORY_LEAVE_GRAVE)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_GRAVE)
	e2:SetCountLimit(1,{id,2})
	e2:SetCost(Orika.BanishSelfCost)
	e2:SetTarget(s.eqtg)
	e2:SetOperation(s.eqop)
	c:RegisterEffect(e2)
	--③ 이 카드의 효과로 장착된 몬스터에 따라 적용 (확정: 문구대로)
	local a=Effect.CreateEffect(c)
	a:SetType(EFFECT_TYPE_FIELD)
	a:SetCode(EFFECT_UPDATE_ATTACK)
	a:SetRange(LOCATION_MZONE)
	a:SetTargetRange(LOCATION_MZONE,LOCATION_MZONE)
	a:SetTarget(s.eqtarget(CARD_BIOCORE_A))
	a:SetValue(1000)
	c:RegisterEffect(a)
	local d=a:Clone()
	d:SetCode(EFFECT_UPDATE_DEFENSE)
	d:SetTarget(s.eqtarget(CARD_BIOCORE_D))
	c:RegisterEffect(d)
	local h=Effect.CreateEffect(c)
	h:SetType(EFFECT_TYPE_FIELD)
	h:SetCode(EFFECT_IMMUNE_EFFECT)
	h:SetRange(LOCATION_MZONE)
	h:SetTargetRange(LOCATION_MZONE,LOCATION_MZONE)
	h:SetTarget(s.eqtarget(CARD_BIOCORE_H))
	h:SetValue(function(e,te,tc)
		local hc=te:GetHandler()
		return te:IsActivated() and hc~=tc and te:GetHandlerPlayer()==1-tc:GetControler()
			and (te:GetActivateLocation()&LOCATION_ONFIELD)~=0
	end)
	c:RegisterEffect(h)
	--④ 장착 중: 이 카드를 특수 소환하고 상대 필드의 카드 1장을 골라 파괴 (대상 지정 X)
	e4=Orika.AddEquippedSummon(c,aux.Stringid(id,3),CATEGORY_DESTROY,{id,3},function(ef,tp,hc)
		local g=Duel.GetFieldGroup(tp,0,LOCATION_ONFIELD)
		if #g==0 then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
		local dg=g:Select(tp,1,1,nil)
		Duel.HintSelection(dg)
		Duel.Destroy(dg,REASON_EFFECT)
	end)
end
function s.ffilter(c,fc,sumtype,tp,sub,mg,sg)
	return c:IsSetCard(SET_CORE,fc,sumtype,tp) and (not sg or not sg:IsExists(s.samename,1,c,c:GetCode(fc,sumtype,tp),fc,sumtype,tp))
end
function s.samename(c,code,fc,sumtype,tp) return c:IsSummonCode(fc,sumtype,tp,code) end
function s.contactfil(tp)
	return Duel.GetMatchingGroup(function(c) return c:IsFaceup() and c:IsAbleToGraveAsCost() end,tp,LOCATION_MZONE,0,nil)
end
function s.contactop(g,tp)
	Duel.SendtoGrave(g,REASON_COST+REASON_MATERIAL)
end
-- ① 릴리스 후보: 레벨이 있는 패/필드 몬스터 (BC 본인은 제외하지 않고, 남는 BC가 있는지 따로 확인)
function s.relfilter(c) return c:IsMonster() and c:HasLevel() and (c:IsLocation(LOCATION_HAND) or c:IsFaceup()) end
function s.ritfilter(c,e,tp) return c:IsCode(CARD_SKYBLUE_BC) and c:IsCanBeSpecialSummoned(e,SUMMON_TYPE_RITUAL,tp,false,true) end
-- 릴리스 후보 (패의 BC는 의식 소환할 카드라 뺀다). 모든 조합을 뒤지는 aux.SelectUnselectGroup은
-- 패가 많을 때 너무 느려서(엔진이 멈춘다) 레벨 합계만 보고 판단한다
function s.relgroup(tp)
	return Duel.GetMatchingGroup(function(x) return s.relfilter(x) and not x:IsCode(CARD_SKYBLUE_BC) end,tp,LOCATION_HAND+LOCATION_MZONE,0,nil)
end
function s.finishable(sg,tp,c)
	return sg:IsContains(c) and sg:GetSum(Card.GetLevel)>=12 and Duel.GetMZoneCount(tp,sg)>0
end
function s.ritcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	local g=s.relgroup(tp)
	if chk==0 then
		return g:IsContains(c) and g:GetSum(Card.GetLevel)>=12 and Duel.GetMZoneCount(tp,c)>0
			and Duel.IsExistingMatchingCard(s.ritfilter,tp,LOCATION_HAND,0,1,nil,e,tp)
	end
	local sg=Group.CreateGroup()
	while true do
		local fin=s.finishable(sg,tp,c)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RELEASE)
		local cg=g:Clone()
		cg:Sub(sg)
		local tc=cg:SelectUnselect(sg,tp,fin,false,1,#g)
		if not tc then
			if fin then break end
		elseif sg:IsContains(tc) then sg:RemoveCard(tc)
		else sg:AddCard(tc) end
	end
	sg:KeepAlive()
	e:SetLabelObject(sg)
	Duel.Release(sg,REASON_COST+REASON_RITUAL+REASON_MATERIAL)
end
function s.rittg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_HAND)
end
function s.ritop(e,tp,eg,ep,ev,re,r,rp)
	local mg=e:GetLabelObject()
	if Duel.GetLocationCount(tp,LOCATION_MZONE)>0 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
		local tc=Duel.SelectMatchingCard(tp,s.ritfilter,tp,LOCATION_HAND,0,1,1,nil,e,tp):GetFirst()
		if tc then
			if mg then tc:SetMaterial(mg) end
			Duel.SpecialSummon(tc,SUMMON_TYPE_RITUAL,tp,tp,false,true,POS_FACEUP)
			tc:CompleteProcedure()
		end
	end
	if mg then mg:DeleteGroup() e:SetLabelObject(nil) end
end
function s.ritmon(c) return c:IsFaceup() and c:IsType(TYPE_RITUAL) end
function s.eqfilter(c) return c:IsSetCard(SET_CORE) and c:IsMonster() and not c:IsForbidden() end
function s.eqtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_SZONE)>0
		and Duel.IsExistingMatchingCard(s.ritmon,tp,LOCATION_MZONE,LOCATION_MZONE,1,nil)
		and Duel.IsExistingMatchingCard(s.eqfilter,tp,LOCATION_GRAVE,0,1,e:GetHandler()) end
	Duel.SetOperationInfo(0,CATEGORY_EQUIP,nil,1,tp,LOCATION_GRAVE)
end
function s.eqop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local ft=math.min(3,(Duel.GetLocationCount(tp,LOCATION_SZONE)))
	if ft<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_FACEUP)
	local tc=Duel.SelectMatchingCard(tp,s.ritmon,tp,LOCATION_MZONE,LOCATION_MZONE,1,1,nil):GetFirst()
	if not tc then return end
	Duel.HintSelection(tc)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
	local g=Duel.SelectMatchingCard(tp,s.eqfilter,tp,LOCATION_GRAVE,0,1,ft,nil)
	for ec in g:Iter() do Orika.EquipMonster(c,tp,ec,tc,id,true) end
	Duel.EquipComplete()
end
function s.eqtarget(code)
	return function(e,tc)
		return tc:GetEquipGroup():IsExists(function(ec) return ec:GetFlagEffect(id)>0 and ec:IsCode(code) end,1,nil)
	end
end
