--마인화
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 패/필드/묘지의 몬스터를 소재로 DH 융합 몬스터 융합 소환, 소재는 제외 (이 카드명의 카드는 1턴에 2장까지)
	local e1=Fusion.CreateSummonEff(c,aux.FilterBoolFunction(Card.IsSetCard,SET_DH),Card.IsAbleToRemove,s.fextra,Fusion.BanishMaterial)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCountLimit(2,id,EFFECT_COUNT_CODE_OATH)
	c:RegisterEffect(e1)
end
function s.fextra(e,tp,mg)
	return Duel.GetMatchingGroup(aux.NecroValleyFilter(Fusion.IsMonsterFilter(Card.IsAbleToRemove)),tp,LOCATION_GRAVE,0,nil)
end
