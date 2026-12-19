--확격보 · 스카이블루 B(버서크)
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--원래 레벨이 9가 아닌 레벨 9 몬스터 × 2
	Xyz.AddProcedure(c,s.mfilter,9,2)
	--① 엑시즈 소환했을 경우: 자신 묘지의 카드 1장을 엑시즈 소재로
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_F)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_XYZ) end)
	e1:SetOperation(s.attop)
	c:RegisterEffect(e1)
	--② 소재 1개 제거: 상대의 다음 메인 페이즈 2 스킵, 그 후 둘 중 하나 적용 가능
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,0})
	e2:SetCost(function(e,tp,eg,ep,ev,re,r,rp,chk)
		local h=e:GetHandler()
		if chk==0 then return h:CheckRemoveOverlayCard(tp,1,REASON_COST) end
		h:RemoveOverlayCard(tp,1,1,REASON_COST)
	end)
	e2:SetOperation(s.skipop)
	c:RegisterEffect(e2)
	Orika.AddAwakenedQuick(c,e2)
	--③ 자신 엑시즈 몬스터가 전투/효과로 파괴될 경우, 대신 이 카드의 소재 1개 제거
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_CONTINUOUS+EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_DESTROY_REPLACE)
	e3:SetRange(LOCATION_MZONE)
	e3:SetTarget(s.reptg)
	e3:SetValue(s.repval)
	e3:SetOperation(function(e,tp) e:GetHandler():RemoveOverlayCard(tp,1,1,REASON_EFFECT) end)
	c:RegisterEffect(e3)
	--④ 상대는 이 카드 이외의 자신 필드의 "확격보" 카드를 효과의 대상으로 할 수 없음
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_FIELD)
	e4:SetProperty(EFFECT_FLAG_IGNORE_IMMUNE)
	e4:SetCode(EFFECT_CANNOT_BE_EFFECT_TARGET)
	e4:SetRange(LOCATION_MZONE)
	e4:SetTargetRange(LOCATION_ONFIELD,0)
	e4:SetTarget(function(e,tc) return tc~=e:GetHandler() and tc:IsSetCard(SET_HGB) end)
	e4:SetValue(aux.tgoval)
	c:RegisterEffect(e4)
	--⑤ 전투로 상대 몬스터를 파괴했을 때: 공격력 +1000, 한 번 더 공격
	local e5=Effect.CreateEffect(c)
	e5:SetDescription(aux.Stringid(id,2))
	e5:SetCategory(CATEGORY_ATKCHANGE)
	e5:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e5:SetCode(EVENT_BATTLE_DESTROYING)
	e5:SetCountLimit(1,{id,1})
	e5:SetCondition(aux.bdocon)
	e5:SetOperation(s.atkop)
	c:RegisterEffect(e5)
end
function s.mfilter(c,xyz,sumtype,tp)
	return c:GetOriginalLevel()~=9 and c:GetFlagEffect(FLAG_ORIGINAL_NINE)==0
end
function s.attop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or c:IsFacedown() then return end
	local g=Duel.GetMatchingGroup(aux.NecroValleyFilter(Card.IsCanBeXyzMaterial),tp,LOCATION_GRAVE,0,nil,c,tp,REASON_EFFECT)
	if #g==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_XMATERIAL)
	Duel.Overlay(c,g:Select(tp,1,1,nil))
end
--묘지, 또는 엑스트라 덱 앞면 표시의 레벨/랭크가 있는 "확격보" 몬스터
function s.gyfilter(c,e,tp)
	if not (c:IsSetCard(SET_HGB) and c:IsMonster() and (c:HasLevel() or c:GetRank()>0) and c:IsCanBeSpecialSummoned(e,0,tp,false,false)) then return false end
	if c:IsLocation(LOCATION_EXTRA) then return c:IsFaceup() and Duel.GetLocationCountFromEx(tp,tp,nil,c)>0 end
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
end
function s.skipop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetCode(EFFECT_SKIP_M2)
	e1:SetTargetRange(0,1)
	e1:SetReset(RESET_PHASE+PHASE_END+RESET_OPPO_TURN)
	Duel.RegisterEffect(e1,tp)
	local b1=Duel.IsExistingMatchingCard(aux.NecroValleyFilter(s.gyfilter),tp,LOCATION_GRAVE+LOCATION_EXTRA,0,1,nil,e,tp)
	local b2=Duel.IsExistingMatchingCard(function(x) return x:IsAbleToRemove(tp,POS_FACEDOWN) end,tp,0,LOCATION_ONFIELD,1,nil)
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,3)},{b2,aux.Stringid(id,4)},{true,aux.Stringid(id,5)})
	if op==1 then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
		local tc=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.gyfilter),tp,LOCATION_GRAVE+LOCATION_EXTRA,0,1,1,nil,e,tp):GetFirst()
		if tc and Duel.SpecialSummonStep(tc,0,tp,tp,false,false,POS_FACEUP) then
			local e2=Effect.CreateEffect(c)
			e2:SetType(EFFECT_TYPE_SINGLE)
			e2:SetCode(tc:IsType(TYPE_XYZ) and EFFECT_CHANGE_RANK or EFFECT_CHANGE_LEVEL)
			e2:SetValue(9)
			e2:SetReset(RESET_EVENT+RESETS_STANDARD)
			tc:RegisterEffect(e2)
			local e3=e2:Clone()
			e3:SetCode(EFFECT_UPDATE_ATTACK)
			e3:SetValue(1500)
			tc:RegisterEffect(e3)
			--확정: 원래 레벨/랭크 변경은 필드에 있는 동안만
			tc:RegisterFlagEffect(FLAG_ORIGINAL_NINE,RESET_EVENT+RESETS_STANDARD,0,1)
			Duel.SpecialSummonComplete()
			Orika.BanishAtEnd(c,tc,tp,true)
		else
			Duel.SpecialSummonComplete()
		end
	elseif op==2 then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
		local g=Duel.SelectMatchingCard(tp,function(x) return x:IsAbleToRemove(tp,POS_FACEDOWN) end,tp,0,LOCATION_ONFIELD,1,1,nil)
		if #g>0 then
			Duel.HintSelection(g)
			Duel.Remove(g,POS_FACEDOWN,REASON_EFFECT)
		end
	end
end
function s.repfilter(c,tp)
	return c:IsFaceup() and c:IsType(TYPE_XYZ) and c:IsControler(tp) and c:IsLocation(LOCATION_MZONE)
		and c:IsReason(REASON_BATTLE+REASON_EFFECT) and not c:IsReason(REASON_REPLACE)
end
function s.reptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return eg:IsExists(s.repfilter,1,nil,tp) and c:CheckRemoveOverlayCard(tp,1,REASON_EFFECT) end
	return Duel.SelectEffectYesNo(tp,c,96)
end
function s.repval(e,c) return s.repfilter(c,e:GetHandlerPlayer()) end
function s.atkop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or c:IsFacedown() then return end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_UPDATE_ATTACK)
	e1:SetValue(1000)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	c:RegisterEffect(e1)
	if c:CanChainAttack() then Duel.ChainAttack() end
end
