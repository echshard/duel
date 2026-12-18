-- 오리카 공용 상수와 함수. 각 카드 스크립트가 Duel.LoadScript("orika.lua")로 불러온다.
if Orika then return end
Orika={}

SET_BS=0xb51
SET_CORE=0xb52
SET_DH=0xd41
SET_HGB=0xc31

-- BS
CARD_SKYBLUE_BS=100101
CARD_FLOWERCAT_BS=100102
CARD_BS_ROUTE=100103
CARD_SKYBLUE_BC=100104
CARD_BS_BELL=100105
CARD_BIOCORE_ADH=100106
CARD_BIOCORE_A=100107
CARD_BIOCORE_D=100108
CARD_BIOCORE_H=100109
CARD_BS_PLANNING=100110
CARD_BS_EXPLOSION=100111
-- DH
CARD_SKYBLUE_DH=100201
CARD_FLOWERCAT_DH=100202
CARD_REMINGTON_DH=100203
CARD_DH_CHADUK=100204
CARD_DH_SIEUN=100205
CARD_DH_DCAT=100206
CARD_DH_DSCISSORS=100207
CARD_DH_SISEON=100208
CARD_DH_BUG=100209
CARD_MAINKA=100210
CARD_DH_REVENGE=100211
CARD_DH_RIBBON=100212
CARD_BUG_MAIN=100213
CARD_SCISSORS_MAIN=100214
-- 확격보
CARD_SKYBLUE_HGB=100301
CARD_FLOWERCAT_HGB=100302
CARD_HGB_ROUTE=100303
CARD_HGB_KKIYA=100304
CARD_HGB_SECURE=100305
CARD_HGB_ISOLATE=100306
CARD_HGB_PROTECT=100307
CARD_HGB_LAB=100308
CARD_HGB_ESCAPE=100309
CARD_HGB_SIP=100310
CARD_HGB_CHAMONG=100311
CARD_HGB_BA=100312
CARD_HGB_CHADUK=100313
CARD_HGB_A=100314
CARD_HGB_B=100315

-- 확격보 · 스카이블루 B의 "원래 레벨/랭크가 9가 된" 몬스터 표시
FLAG_ORIGINAL_NINE=100315

-- "마인화"라는 카드명이 쓰여 있는 카드 (확정: 마인화 자체 포함)
function Orika.IsMainkaListed(c)
	return c:IsCode(CARD_MAINKA,CARD_DH_CHADUK,CARD_DH_SIEUN)
end

-- 엔드 페이즈에 처리하는 지연 효과 공통
local function delayed(c,tc,tp,desc,op)
	local fid=c:GetFieldID()
	tc:RegisterFlagEffect(c:GetOriginalCode()*10+7,RESET_EVENT+RESETS_STANDARD,0,1,fid)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_PHASE+PHASE_END)
	e1:SetCountLimit(1)
	e1:SetLabel(fid)
	e1:SetLabelObject(tc)
	e1:SetCondition(function(e)
		local t=e:GetLabelObject()
		if t:GetFlagEffectLabel(c:GetOriginalCode()*10+7)==e:GetLabel() then return true end
		e:Reset()
		return false
	end)
	e1:SetOperation(function(e) op(e:GetLabelObject()) end)
	e1:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e1,tp)
end
function Orika.DestroyAtEnd(c,tc,tp)
	delayed(c,tc,tp,nil,function(t) Duel.Destroy(t,REASON_EFFECT) end)
end
function Orika.BanishAtEnd(c,tc,tp,facedown)
	delayed(c,tc,tp,nil,function(t) Duel.Remove(t,facedown and POS_FACEDOWN or POS_FACEUP,REASON_EFFECT) end)
end
function Orika.ReturnHandAtEnd(c,tc,tp)
	delayed(c,tc,tp,nil,function(t) Duel.SendtoHand(t,nil,REASON_EFFECT) end)
end

-- 효과 무효 (턴 종료시까지 또는 계속)
function Orika.NegateCard(c,tc,reset)
	reset=reset or (RESET_EVENT+RESETS_STANDARD+RESET_PHASE+PHASE_END)
	Duel.NegateRelatedChain(tc,RESET_TURN_SET)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetCode(EFFECT_DISABLE)
	e1:SetReset(reset)
	tc:RegisterEffect(e1)
	local e2=e1:Clone()
	e2:SetCode(EFFECT_DISABLE_EFFECT)
	e2:SetValue(RESET_TURN_SET)
	tc:RegisterEffect(e2)
	-- 무효인 동안에는 유발 효과도 발동할 수 없다 (소환과 동시에 무효가 된 몬스터의 "소환 성공시" 효과 포함)
	local e4=e1:Clone()
	e4:SetCode(EFFECT_CANNOT_TRIGGER)
	tc:RegisterEffect(e4)
	if tc:IsType(TYPE_TRAPMONSTER) then
		local e3=e1:Clone()
		e3:SetCode(EFFECT_DISABLE_TRAPMONSTER)
		tc:RegisterEffect(e3)
	end
end

-- 몬스터를 장착 마법 카드 취급으로 장착 (장착 대상 고정)
-- step=true면 여러 장을 연달아 장착하고 마지막에 Duel.EquipComplete()를 부른다
function Orika.EquipMonster(c,tp,tc,target,flag,step)
	if not Duel.Equip(tp,tc,target,true,step and true or false) then return false end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_OWNER_RELATE)
	e1:SetCode(EFFECT_EQUIP_LIMIT)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	e1:SetLabelObject(target)
	e1:SetValue(function(e,ec) return ec==e:GetLabelObject() end)
	tc:RegisterEffect(e1)
	if flag then tc:RegisterFlagEffect(flag,RESET_EVENT+RESETS_STANDARD,0,1) end
	return true
end

-- 장착 마법 카드 취급인 이 카드를 특수 소환 (바이오 코어 A ④, D ③, H ②)
function Orika.EquippedSpCon(e)
	local c=e:GetHandler()
	return c:GetEquipTarget()~=nil and c:IsOriginalType(TYPE_MONSTER)
end

-- 펜듈럼 몬스터가 필드에서 묘지로 갈 때 엑스트라 덱 대신 묘지로 (확격보 ④)
-- 엔진 규칙상 먼저 엑스트라 덱 앞면으로 간 뒤, 같은 이유로 곧바로 묘지로 옮긴다
function Orika.AddGraveInsteadOfExtra(c)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EVENT_TO_DECK)
	e1:SetCondition(function(e)
		local h=e:GetHandler()
		return h:IsLocation(LOCATION_EXTRA) and h:IsFaceup() and h:IsPreviousLocation(LOCATION_ONFIELD)
	end)
	e1:SetOperation(function(e)
		local h=e:GetHandler()
		Duel.SendtoGrave(h,(h:GetReason()&~REASON_TEMPORARY)|REASON_REDIRECT)
	end)
	c:RegisterEffect(e1)
	return e1
end

-- 확격보 · 스카이블루 A ④: 다른 확격보 몬스터의 "자신 메인 페이즈에 발동할 수 있다" 효과를 상대 메인 페이즈에도
-- 스펠 스피드 1 그대로(확정): 체인이 비어 있을 때만 발동
function Orika.AwakenedCon(e,tp)
	tp=tp or e:GetHandlerPlayer()
	return Duel.GetTurnPlayer()==1-tp and Duel.IsMainPhase() and Duel.GetCurrentChain()==0
		and Duel.IsExistingMatchingCard(function(x) return x:IsFaceup() and x:IsCode(CARD_HGB_A) end,tp,LOCATION_MZONE,0,1,e:GetHandler())
end
function Orika.AddAwakenedQuick(c,ignition)
	local e=ignition:Clone()
	e:SetType(EFFECT_TYPE_QUICK_O)
	e:SetCode(EVENT_FREE_CHAIN)
	local base=ignition:GetCondition()
	e:SetCondition(function(ef,tp,eg,ep,ev,re,r,rp)
		return Orika.AwakenedCon(ef,tp) and (not base or base(ef,tp,eg,ep,ev,re,r,rp))
	end)
	e:SetHintTiming(0,TIMING_MAIN_END)
	c:RegisterEffect(e)
	return e
end

-- 장착 카드로 이 카드를 특수 소환하는 퀵 효과 공통 틀
function Orika.AddEquippedSummon(c,desc,cat,countcode,opfn)
	local e=Effect.CreateEffect(c)
	e:SetDescription(desc)
	e:SetCategory(CATEGORY_SPECIAL_SUMMON+(cat or 0))
	e:SetType(EFFECT_TYPE_QUICK_O)
	e:SetCode(EVENT_FREE_CHAIN)
	e:SetRange(LOCATION_SZONE)
	e:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END+TIMING_BATTLE_START)
	e:SetCountLimit(1,countcode)
	e:SetCondition(Orika.EquippedSpCon)
	e:SetTarget(function(ef,tp,eg,ep,ev,re,r,rp,chk)
		local h=ef:GetHandler()
		if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and h:IsCanBeSpecialSummoned(ef,0,tp,false,false) end
		Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,h,1,0,0)
	end)
	e:SetOperation(function(ef,tp,eg,ep,ev,re,r,rp)
		local h=ef:GetHandler()
		if not h:IsRelateToEffect(ef) then return end
		if Duel.SpecialSummon(h,0,tp,tp,false,false,POS_FACEUP)>0 then
			opfn(ef,tp,h)
		end
	end)
	c:RegisterEffect(e)
	return e
end

-- ───── 코스트 하우스 룰 (확정 2026-12-18) ─────
-- 보호 효과(효과로 파괴되지 않음, 제외되지 않음, 릴리스할 수 없음 등) 때문에 코스트를 낼 수 없는 카드도
-- 코스트로 고를 수 있다. 그 카드는 처리되지 않고 남지만, 효과는 그대로 발동한다.
function Orika.CostDiscardCheck(tp,ex)
	return Duel.IsExistingMatchingCard(nil,tp,LOCATION_HAND,0,1,ex)
end
function Orika.CostDiscard(tp,ex)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DISCARD)
	local g=Duel.SelectMatchingCard(tp,nil,tp,LOCATION_HAND,0,1,1,ex)
	Duel.SendtoGrave(g,REASON_COST+REASON_DISCARD)
end
-- 묘지의 이 카드를 제외하는 코스트 (aux.bfgcost 대신)
function Orika.BanishSelfCost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.Remove(e:GetHandler(),POS_FACEUP,REASON_COST)
end
-- 이 카드를 릴리스하는 코스트
function Orika.ReleaseSelfCost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.Release(e:GetHandler(),REASON_COST)
end
