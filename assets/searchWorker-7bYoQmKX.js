var Me=Object.defineProperty;var xe=(t,e,n)=>e in t?Me(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var K=(t,e,n)=>xe(t,typeof e!="symbol"?e+"":e,n);var ye=`--[[
	Archetype setcode constants list (akin to common card names).
	Includes every archetype that's being used in OCG/TCG card scripts.
	
	To be formatted, probably alphabetically while keeping sub-archetypes with the original.

	Available/unused values:
	- 0x68
	- 0x6c
	- 0x8c
	- 0xb6
	- 0xb8
--]]

SET_ALLY_OF_JUSTICE               = 0x1
SET_GENEX                         = 0x2
SET_R_GENEX                       = 0x1002
SET_GENEX_ALLY                    = 0x2002
SET_HORUS                         = 0x3
SET_HORUS_THE_BLACK_FLAME_DRAGON  = 0x1003
SET_AMAZONESS                     = 0x4
SET_ARCANA_FORCE                  = 0x5
SET_DARK_WORLD                    = 0x6
SET_ANCIENT_GEAR                  = 0x7
SET_HERO                          = 0x8
SET_ELEMENTAL_HERO                = 0x3008
SET_VISION_HERO                   = 0x5008
SET_EVIL_HERO                     = 0x6008
SET_MASKED_HERO                   = 0xa008
SET_DESTINY_HERO                  = 0xc008
SET_NEOS                          = 0x9
SET_LSWARM                        = 0xa
SET_STEELSWARM                    = 0x100a
SET_INFERNITY                     = 0xb
SET_ALIEN                         = 0xc
SET_SABER                         = 0xd
SET_X_SABER                       = 0x100d
SET_XX_SABER                      = 0x300d
SET_ELEMENTSABER                  = 0x400d
SET_WATT                          = 0xe
SET_OJAMA                         = 0xf
SET_GUSTO                         = 0x10
SET_KARAKURI                      = 0x11
SET_FROG                          = 0x12
SET_MEKLORD                       = 0x13
SET_MEKLORD_EMPEROR               = 0x3013
SET_MEKLORD_ARMY                  = 0x6013
SET_MEKLORD_ASTRO                 = 0x9013
SET_ALLURE_QUEEN                  = 0x14
SET_BES                           = 0x15
SET_ROID                          = 0x16
SET_VEHICROID                     = 0x1016
SET_SPEEDROID                     = 0x2016
SET_SYNCHRO                       = 0x17
SET_SYNCHRON                      = 0x1017
SET_SYNCHRO_DRAGON                = 0x2017
SET_CLOUDIAN                      = 0x18
SET_GLADIATOR                     = 0x19
SET_GLADIATOR_BEAST               = 0x1019
SET_DARK_SCORPION                 = 0x1a
SET_PHANTOM_BEAST                 = 0x1b
SET_MECHA_PHANTOM_BEAST           = 0x101b
SET_SPIRIT_MESSAGE                = 0x1c
SET_KOAKI_MEIRU                   = 0x1d
SET_CHRYSALIS                     = 0x1e
SET_NEO_SPACIAN                   = 0x1f
SET_SHIEN                         = 0x20
SET_EARTHBOUND                    = 0x21
SET_EARTHBOUND_IMMORTAL           = 0x1021
SET_JURRAC                        = 0x22
SET_MALEFIC                       = 0x23
SET_SCRAP                         = 0x24
SET_IRON_CHAIN                    = 0x25
SET_MORPHTRONIC                   = 0x26
SET_TG                            = 0x27
SET_BATTERYMAN                    = 0x28
SET_DRAGUNITY                     = 0x29
SET_NATURIA                       = 0x2a
SET_NINJA                         = 0x2b
SET_FLAMVELL                      = 0x2c
SET_NITRO                         = 0x2d
SET_GRAVEKEEPERS                  = 0x2e
SET_ICE_BARRIER                   = 0x2f
SET_VYLON                         = 0x30
SET_FORTUNE_LADY                  = 0x31
SET_VOLCANIC                      = 0x32
SET_BLACKWING                     = 0x33
SET_ASSAULT_BLACKWING             = 0x1033
SET_CRYSTAL                       = 0x34
SET_CRYSTAL_BEAST                 = 0x1034
SET_ULTIMATE_CRYSTAL              = 0x2034
SET_ADVANCED_CRYSTAL_BEAST        = 0x5034
SET_FABLED                        = 0x35
SET_MACHINA                       = 0x36
SET_MIST_VALLEY                   = 0x37
SET_LIGHTSWORN                    = 0x38
SET_LAVAL                         = 0x39
SET_GISHKI                        = 0x3a
SET_RED_EYES                      = 0x3b
SET_REPTILIANNE                   = 0x3c
SET_SIX_SAMURAI                   = 0x3d
SET_SECRET_SIX_SAMURAI            = 0x103d
SET_WORM                          = 0x3e
SET_MAJESTIC                      = 0x3f
SET_FORBIDDEN_ONE                 = 0x40
SET_LV                            = 0x41
SET_NORDIC                        = 0x42
SET_NORDIC_ASCENDANT              = 0x3042
SET_NORDIC_BEAST                  = 0x6042
SET_NORDIC_ALFAR                  = 0xa042
SET_NORDIC_RELIC                  = 0x5042
SET_JUNK                          = 0x43
SET_THE_AGENT                     = 0x44
SET_ARCHFIEND                     = 0x45
SET_RED_DRAGON_ARCHFIEND          = 0x1045
SET_POLYMERIZATION                = 0x46
SET_FUSION                        = 0x46
SET_FUSION_DRAGON                 = 0x1046
SET_GEM                           = 0x47
SET_GEM_KNIGHT                    = 0x1047
SET_NUMBER                        = 0x48
SET_NUMBER_C                      = 0x1048
SET_NUMBER_C39                    = 0x5048
SET_NUMBER_99                     = 0x8048
SET_SKYBLASTER                    = 0x49
SET_TIMELORD                      = 0x4a
SET_AESIR                         = 0x4b
SET_TRAP_HOLE                     = 0x4c
SET_BEASTS_BATTLE                 = 0x4d
SET_EVOLTILE                      = 0x304e
SET_EVOLSAUR                      = 0x604e
SET_EVOLZAR                       = 0x504e
SET_DARK_LUCIUS                   = 0x4f
SET_ASSAULT_MODE                  = 0x104f
SET_VENOM                         = 0x50
SET_STARVING_VENOM                = 0x1050
SET_GADGET                        = 0x51
SET_GUARDIAN                      = 0x52
SET_GATE_GUARDIAN                 = 0x1052
SET_SKULL_GUARDIAN                = 0x2052
SET_CONSTELLAR                    = 0x53
SET_GAGAGA                        = 0x54
SET_PHOTON                        = 0x55
SET_INZEKTOR                      = 0x56
SET_RESONATOR                     = 0x57
SET_WIND_UP                       = 0x58
SET_GOGOGO                        = 0x59
SET_PENGUIN                       = 0x5a
SET_INMATO                        = 0x5b
SET_SPHINX                        = 0x5c
SET_ULTIMATE_INSECT               = 0x5d
SET_DARK_MIMIC                    = 0x5e
SET_MYSTIC_SWORDSMAN              = 0x5f
SET_BAMBOO_SWORD                  = 0x60
SET_NINJITSU_ART                  = 0x61
SET_TOON                          = 0x62
SET_REACTOR                       = 0x63
SET_HARPIE                        = 0x64
SET_HARPIE_LADY                   = 0x1064
SET_INFESTATION                   = 0x65
SET_MAGNET                        = 0x1066
SET_WARRIOR                       = 0x2066
SET_MAGNET_WARRIOR                = 0x3066
SET_SYMPHONIC_WARRIOR             = 0x6066
SET_MAGNET_WARRIOR_SIGMA          = 0xb066
SET_HIERATIC                      = 0x69
SET_BUTTERSPY                     = 0x6a
SET_BOUNZER                       = 0x6b
SET_DJINN                         = 0x6d
SET_PROPHECY                      = 0x6e
SET_SPELLBOOK                     = 0x106e
SET_HEROIC                        = 0x6f
SET_HEROIC_CHALLENGER             = 0x106f
SET_HEROIC_CHAMPION               = 0x206f
SET_CHRONOMALY                    = 0x70
SET_MADOLCHE                      = 0x71
SET_GEARGIA                       = 0x72
SET_GEARGIANO                     = 0x1072
SET_XYZ                           = 0x73
SET_CXYZ                          = 0x1073
SET_XYZ_DRAGON                    = 0x2073
SET_ARMORED_XYZ                   = 0x4073
SET_MERMAIL                       = 0x74
SET_ABYSS                         = 0x75
SET_HERALDIC_BEAST                = 0x76
SET_ATLANTEAN                     = 0x77
SET_NIMBLE                        = 0x78
SET_FIRE_FIST                     = 0x79
SET_NOBLE_KNIGHT                  = 0x107a
SET_INFERNOBLE_KNIGHT             = 0x507a
SET_NOBLE_ARMS                    = 0x207a
SET_INFERNOBLE_ARMS               = 0x607a
SET_GALAXY                        = 0x7b
SET_GALAXY_EYES                   = 0x107b
SET_GALAXY_EYES_TACHYON_DRAGON    = 0x307b
SET_FIRE_FORMATION                = 0x7c
SET_HAZY                          = 0x7d
SET_HAZY_FLAME                    = 0x107d
SET_ZEXAL                         = 0x7e
SET_ZW                            = 0x107e
SET_ZS                            = 0x207e
SET_UTOPIC                        = 0x7f
SET_UTOPIA                        = 0x107f
SET_UTOPIC_FUTURE                 = 0x207f
SET_DUSTON                        = 0x80
SET_FIRE_KING                     = 0x81
SET_FIRE_KING_AVATAR              = 0x1081
SET_DODODO                        = 0x82
SET_PUPPET                        = 0x83
SET_GIMMICK_PUPPET                = 0x1083
SET_BATTLIN_BOXER                 = 0x84
SET_SUPER_DEFENSE_ROBOT           = 0x85
SET_STAR_SERAPH                   = 0x86
SET_UMBRAL_HORROR                 = 0x87
SET_BUJIN                         = 0x88
SET_HOLE                          = 0x89
SET_TRAPTRIX                      = 0x8a
SET_MALICEVOROUS                  = 0x8b
SET_GHOSTRICK                     = 0x8d
SET_VAMPIRE                       = 0x8e
SET_ZUBABA                        = 0x8f
SET_SYLVAN                        = 0x90
SET_NECROVALLEY                   = 0x91
SET_HERALDRY                      = 0x92
SET_CYBER                         = 0x93
SET_CYBER_DRAGON                  = 0x1093
SET_CYBER_ANGEL                   = 0x2093
SET_CYBERDARK                     = 0x4093
SET_CYBERNETIC                    = 0x94
SET_RANK_UP_MAGIC                 = 0x95
SET_FISHBORG                      = 0x96
SET_ARTIFACT                      = 0x97
SET_MAGICIAN                      = 0x98
SET_ODD_EYES                      = 0x99
SET_SUPERHEAVY_SAMURAI            = 0x9a
SET_SUPERHEAVY_SAMURAI_SOUL       = 0x109a
SET_MELODIOUS                     = 0x9b
SET_MELODIOUS_MAESTRA             = 0x109b
SET_TELLARKNIGHT                  = 0x9c
SET_STELLARKNIGHT                 = 0x109c
SET_SHADDOLL                      = 0x9d
SET_YANG_ZING                     = 0x9e
SET_PERFORMAPAL                   = 0x9f
SET_LEGENDARY_KNIGHT              = 0xa0
SET_LEGENDARY_DRAGON              = 0xa1
SET_DARK_MAGICIAN                 = 0x10a2
SET_MAGICIAN_GIRL                 = 0x20a2
SET_DARK_MAGICIAN_GIRL            = 0x30a2
SET_STARDUST                      = 0xa3
SET_KURIBOH                       = 0xa4
SET_WINGED_KURIBOH                = 0x10a4
SET_CHANGE                        = 0xa5
SET_SPROUT                        = 0xa6
SET_ARTORIGUS                     = 0xa7
SET_LAUNDSALLYN                   = 0xa8
SET_FLUFFAL                       = 0xa9
SET_QLI                           = 0xaa
SET_APOQLIPHORT                   = 0x10aa
SET_DESKBOT                       = 0xab
SET_GOBLIN                        = 0xac
SET_GOBLIN_RIDER                  = 0x10ac
SET_FRIGHTFUR                     = 0xad
SET_DARK_CONTRACT                 = 0xae
SET_DD                            = 0xaf
SET_DDD                           = 0x10af
SET_GOTTOMS                       = 0xb0
SET_BURNING_ABYSS                 = 0xb1
SET_UA                            = 0xb2
SET_YOSENJU                       = 0xb3
SET_NEKROZ                        = 0xb4
SET_RITUAL_BEAST                  = 0xb5
SET_RITUAL_BEAST_TAMER            = 0x10b5
SET_SPIRITUAL_BEAST               = 0x20b5
SET_SPIRITUAL_BEAST_TAMER         = 0x30b5
SET_RITUAL_BEAST_ULTI             = 0x40b5
SET_OUTER_ENTITY                  = 0x10b7
SET_ELDER_ENTITY                  = 0x20b7
SET_OLD_ENTITY                    = 0x40b7
SET_BLAZE_ACCELERATOR             = 0xb9
SET_RAIDRAPTOR                    = 0xba
SET_INFERNOID                     = 0xbb
SET_JINZO                         = 0xbc
SET_GAIA_THE_FIERCE_KNIGHT        = 0xbd
SET_MONARCH                       = 0xbe
SET_CHARMER                       = 0xbf
SET_POSSESSED                     = 0xc0
SET_FAMILIAR_POSSESSED            = 0x10c0
SET_PSY_FRAME                     = 0xc1
SET_PSY_FRAMEGEAR                 = 0x10c1
SET_POWER_TOOL                    = 0xc2
SET_EDGE_IMP                      = 0xc3
SET_ZEFRA                         = 0xc4
SET_VOID                          = 0xc5
SET_VOID_OGRE_DRAGON              = 0x10c5
SET_PERFORMAGE                    = 0xc6
SET_DRACOSLAYER                   = 0xc7
SET_IGKNIGHT                      = 0xc8
SET_AROMA                         = 0xc9
SET_EMPOWERED_WARRIOR             = 0xca
SET_AETHER                        = 0xcb
SET_PREDICTION_PRINCESS           = 0xcc
SET_AQUAACTRESS                   = 0x10cd
SET_AQUARIUM                      = 0x20cd
SET_CHAOS                         = 0xcf
SET_BLACK_LUSTER_SOLDIER          = 0x10cf
SET_MAJESPECTER                   = 0xd0
SET_GRAYDLE                       = 0xd1
SET_KOZMO                         = 0xd2
SET_KAIJU                         = 0xd3
SET_PALEOZOIC                     = 0xd4
SET_DANTE                         = 0xd5
SET_DESTRUCTION_SWORD             = 0xd6
SET_BUSTER_BLADER                 = 0xd7
SET_DINOMIST                      = 0xd8
SET_SHIRANUI                      = 0xd9
SET_SHIRANUI_SPECTRALSWORD        = 0x10d9
SET_DRACOVERLORD                  = 0xda
SET_PHANTOM_KNIGHTS               = 0xdb
SET_THE_PHANTOM_KNIGHTS           = 0x10db
SET_SUPER_QUANT                   = 0xdc
SET_SUPER_QUANTUM                 = 0x10dc
SET_SUPER_QUANTAL_MECH_BEAST      = 0x20dc
SET_BLUE_EYES                     = 0xdd
SET_EXODIA                        = 0xde
SET_LUNALIGHT                     = 0xdf
SET_AMORPHAGE                     = 0xe0
SET_METALFOES                     = 0xe1
SET_TRIAMID                       = 0xe2
SET_CUBIC                         = 0xe3
SET_CELTIC_GUARD                  = 0xe4
SET_CIPHER                        = 0xe5
SET_CIPHER_DRAGON                 = 0x10e5
SET_FLOWER_CARDIAN                = 0xe6
SET_SILENT_SWORDSMAN              = 0xe7
SET_SILENT_MAGICIAN               = 0xe8
SET_MAGNA_WARRIOR                 = 0xe9
SET_CRYSTRON                      = 0xea
SET_CHEMICRITTER                  = 0xeb
SET_ABYSS_ACTOR                   = 0x10ec
SET_ABYSS_SCRIPT                  = 0x20ec
SET_SUBTERROR                     = 0xed
SET_SUBTERROR_BEHEMOTH            = 0x10ed
SET_SPYRAL                        = 0xee
SET_SPYRAL_GEAR                   = 0x10ee
SET_SPYRAL_MISSION                = 0x20ee
SET_DARKLORD                      = 0xef
SET_WINDWITCH                     = 0xf0
SET_ZOODIAC                       = 0xf1
SET_PENDULUM                      = 0xf2
SET_PENDULUM_DRAGON               = 0x10f2
SET_PENDULUMGRAPH                 = 0x20f2
SET_PREDAP                        = 0xf3
SET_PREDAPLANT                    = 0x10f3
SET_INVOKED                       = 0xf4
SET_GANDORA                       = 0xf5
SET_SKYSCRAPER                    = 0xf6
SET_LYRILUSC                      = 0xf7
SET_SUPREME_KING_GATE             = 0x10f8
SET_SUPREME_KING_DRAGON           = 0x20f8
SET_TRUE_DRACO_KING               = 0xf9
SET_PHANTASM_SPIRAL               = 0xfa
SET_TRICKSTAR                     = 0xfb
SET_GOUKI                         = 0xfc
SET_WORLD_CHALICE                 = 0xfd
SET_WORLD_LEGACY                  = 0xfe
SET_CLEAR_WING                    = 0xff
SET_BONDING                       = 0x100
SET_CODE_TALKER                   = 0x101
SET_ROKKET                        = 0x102
SET_ALTERGEIST                    = 0x103
SET_KRAWLER                       = 0x104
SET_METAPHYS                      = 0x105
SET_VENDREAD                      = 0x106
SET_FA                            = 0x107
SET_MAGICAL_MUSKET                = 0x108
SET_THE_WEATHER                   = 0x109
SET_PARSHATH                      = 0x10a
SET_TINDANGLE                     = 0x10b
SET_MEKK_KNIGHT                   = 0x10c
SET_MYTHICAL_BEAST                = 0x10d
SET_EVOLUTION_PILL                = 0x10e
SET_BORREL                        = 0x10f
SET_RELINQUISHED                  = 0x110
SET_EYES_RESTRICT                 = 0x1110
SET_ARMED_DRAGON                  = 0x111
SET_ARMED_DRAGON_THUNDER          = 0x1111
SET_KNIGHTMARE                    = 0x112
SET_ELEMENTAL_LORD                = 0x113
SET_FUR_HIRE                      = 0x114
SET_SKY_STRIKER                   = 0x115
SET_SKY_STRIKER_ACE               = 0x1115
SET_CRUSADIA                      = 0x116
SET_IMPCANTATION                  = 0x117
SET_CYNET                         = 0x118
SET_SALAMANGREAT                  = 0x119
SET_DINOWRESTLER                  = 0x11a
SET_ORCUST                        = 0x11b
SET_THUNDER_DRAGON                = 0x11c
SET_FORBIDDEN                     = 0x11d
SET_DANGER                        = 0x11e
SET_NEPHTHYS                      = 0x11f
SET_PRANK_KIDS                    = 0x120
SET_MAYAKASHI                     = 0x121
SET_VALKYRIE                      = 0x122
SET_ROSE                          = 0x123
SET_ROSE_DRAGON                   = 0x1123
SET_MACHINE_ANGEL                 = 0x124
SET_SMILE                         = 0x125
SET_TIME_THIEF                    = 0x126
SET_INFINITRACK                   = 0x127
SET_WITCHCRAFTER                  = 0x128
SET_EVIL_EYE                      = 0x129
SET_ENDYMION                      = 0x12a
SET_MARINCESS                     = 0x12b
SET_TENYI                         = 0x12c
SET_SIMORGH                       = 0x12d
SET_FORTUNE_FAIRY                 = 0x12e
SET_BATTLEWASP                    = 0x12f
SET_UNCHAINED                     = 0x130
SET_UNCHAINED_SOUL                = 0x1130
SET_DREAM_MIRROR                  = 0x131
SET_MATHMECH                      = 0x132
SET_DRAGONMAID                    = 0x133
SET_GENERAIDER                    = 0x134
SET_IGNISTER                      = 0x135
SET_AI                            = 0x136
SET_ANCIENT_WARRIORS              = 0x137
SET_MEGALITH                      = 0x138
SET_ONOMAT                        = 0x139
SET_PALLADIUM                     = 0x13a
SET_REBELLION                     = 0x13b
SET_CODEBREAKER                   = 0x13c
SET_NEMESES                       = 0x13d
SET_BARBAROS                      = 0x13e
SET_PLUNDER_PATROLL               = 0x13f
SET_ADAMANCIPATOR                 = 0x140
SET_RIKKA                         = 0x141
SET_ELDLICH                       = 0x142
SET_ELDLIXIR                      = 0x143
SET_GOLDEN_LAND                   = 0x144
SET_PHANTASM                      = 0x145
SET_SACRED_BEAST                  = 0x1145
SET_DOGMATIKA                     = 0x146
SET_MELFFY                        = 0x147
SET_POTAN                         = 0x148
SET_ROLAND                        = 0x149
SET_APPLIANCER                    = 0x14a
SET_NUMERON                       = 0x14b
SET_NUMERON_GATE                  = 0x114b
SET_FOSSIL                        = 0x14c
SET_SPIRITUAL_EARTH_ART           = 0x314d
SET_SPIRITUAL_FIRE_ART            = 0x514d
SET_SPIRITUAL_WATER_ART           = 0x614d
SET_SPIRITUAL_WIND_ART            = 0xa14d
SET_DUAL_AVATAR                   = 0x14e
SET_TRI_BRIGADE                   = 0x14f
SET_VIRTUAL_WORLD                 = 0x150
SET_VIRTUAL_WORLD_GATE            = 0x1150
SET_DRYTRON                       = 0x151
SET_MAGISTUS                      = 0x152
SET_KI_SIKIL                      = 0x153
SET_LIL_LA                        = 0x154
SET_EVIL_TWIN                     = 0x155
SET_LIVE_TWIN                     = 0x156
SET_SUNAVALON                     = 0x1157
SET_SUNVINE                       = 0x2157
SET_SUNSEED                       = 0x4157
SET_SPRINGANS                     = 0x158
SET_MYUTANT                       = 0x159
SET_S_FORCE                       = 0x15a
SET_STARRY_KNIGHT                 = 0x15b
SET_DOLL_MONSTER                  = 0x15c
SET_RANK_DOWN_MAGIC               = 0x15d
SET_AMAZEMENT                     = 0x15e
SET_ATTRACTION                    = 0x15f
SET_BRANDED                       = 0x160
SET_WAR_ROCK                      = 0x161
SET_MATERIACTOR                   = 0x162
SET_OGDOADIC                      = 0x163
SET_SOLFACHORD                    = 0x164
SET_GRANSOLFACHORD                = 0x1164
SET_URSARCTIC                     = 0x165
SET_DESPIA                        = 0x166
SET_MAGIKEY                       = 0x167
SET_GUNKAN                        = 0x168
SET_MYSTICAL_BEAST_OF_THE_FOREST  = 0x1169
SET_MYSTICAL_SPIRIT_OF_THE_FOREST = 0x2169
SET_STEALTH_KRAGEN                = 0x16a
SET_NUMEROUNIOUS                  = 0x16b
SET_NUMBER_SPELL_TRAP             = 0x16c
SET_SWORDSOUL                     = 0x16d
SET_ICEJADE                       = 0x16e
SET_FLOOWANDEREEZE                = 0x16f
SET_TOPOLOGIC                     = 0x170
SET_HYPERION                      = 0x171
SET_BEETROOPER                    = 0x172
SET_PUNK                          = 0x173
SET_EXOSISTER                     = 0x174
SET_DINOMORPHIA                   = 0x175
SET_LADY_OF_LAMENT                = 0x176
SET_SEVENTH                       = 0x177
SET_BARIANS                       = 0x1178
SET_BATTLEGUARD                   = 0x2178
SET_KAIRYU_SHIN                   = 0x179
SET_SEA_STEALTH                   = 0x17a
SET_THERION                       = 0x17b
SET_SCARECLAW                     = 0x17c
SET_LIBROMANCER                   = 0x17d
SET_VAYLANTZ                      = 0x17e
SET_LABRYNTH                      = 0x17f
SET_WELCOME_LABRYNTH              = 0x117f
SET_RUNICK                        = 0x180
SET_SPRIGHT                       = 0x181
SET_TEARLAMENTS                   = 0x182
SET_VERNUSYLPH                    = 0x183
SET_MOKEY_MOKEY                   = 0x184
SET_WINGMAN                       = 0x185
SET_DOODLE_BEAST                  = 0x1186
SET_DOODLEBOOK                    = 0x2186
SET_G_GOLEM                       = 0x187
SET_RAINBOW_BRIDGE                = 0x188
SET_BYSTIAL                       = 0x189
SET_GHOTI                         = 0x18b
SET_KASHTIRA                      = 0x18a
SET_GOLD_PRIDE                    = 0x193
SET_KOALA                         = 0x67
SET_RESCUE_ACE                    = 0x18c
SET_PURRELY                       = 0x18d
SET_MIKANKO                       = 0x18e
SET_AQUAMIRROR                    = 0x18f
SET_FIREWALL                      = 0x190
SET_MANNADIUM                     = 0x191
SET_NEMLERIA                      = 0x192
SET_LABYRINTH_WALL                = 0x194
SET_FAVORITE                      = 0x195
SET_VANQUISH_SOUL                 = 0x196
SET_NOUVELLES                     = 0x197
SET_RECIPE                        = 0x198
SET_VISAS                         = 0x199
SET_MEMENTO                       = 0x19a
SET_CENTUR_ION                    = 0x19b
SET_VAALMONICA                    = 0x19c
SET_YUBEL                         = 0x19d
SET_VOICELESS_VOICE               = 0x19e
SET_TOY                           = 0x1a0
SET_TENPAI_DRAGON                 = 0x1a1
SET_SANGEN                        = 0x1a2
SET_RAGNARAIKA                    = 0x1a3
SET_MILLENNIUM                    = 0x1a6
SET_EXODD                         = 0x1a7
SET_FIENDSMITH                    = 0x1a8
SET_WHITE_FOREST                  = 0x1aa
SET_MULCHARMY                     = 0x1ac
SET_EMBLEMA                       = 0x1ad
SET_COUNTER                       = 0x200
SET_BATTLIN_BOXING                = 0x201
SET_VEDA                          = 0x202
SET_DIABELL                       = 0x203
SET_DIABELLSTAR                   = 0x1203
SET_SINFUL_SPOILS                 = 0x204
SET_SNAKE_EYE                     = 0x205
SET_PATISSCIEL                    = 0x206
SET_HEART                         = 0x207
SET_TISTINA                       = 0x208
SET_WHITE_AURA                    = 0x119f
SET_SALAMANDRA                    = 0x1a4
SET_ASHENED                       = 0x1a5
SET_BLUE_TEARS                    = 0x1a9
SET_TACHYON                       = 0x1ab
SET_SHARK                         = 0x1ae
SET_SHARK_DRAKE                   = 0x11ae
SET_WEDJU                         = 0x1af
SET_PRIMITE                       = 0x1b0
SET_SIX_STRIKE                    = 0x1b1
SET_METALMORPH                    = 0x1b2
SET_MORGANITE                     = 0x1b3
SET_AZAMINA                       = 0x1b4
SET_MIMIGHOUL                     = 0x1b5
SET_RYZEAL                        = 0x1b6
SET_SCHOOLWORK                    = 0x1b7
SET_RYU_GE                        = 0x1b8
SET_MALISS                        = 0x1b9
SET_ARGOSTARS                     = 0x1ba
SET_AQUA_JET                      = 0x1bb
SET_DRAGON_RULER                  = 0x1bc
SET_MITSURUGI                     = 0x1bd
SET_DOMINUS                       = 0x1bf
SET_DOMINUS_PURGE                 = 0x11bf
SET_APOPHIS                       = 0x1c2
SET_SERKET                        = 0x1c3
SET_REGENESIS                     = 0x1be
SET_TELEPORT                      = 0x1c5
SET_POWER_PATRON                  = 0x1c6
SET_ARTMAGE                       = 0x1c7
SET_RB                            = 0x1ca
SET_DRACOTAIL                     = 0x1c0
SET_YUMMY                         = 0x1c1
SET_K9                            = 0x1c4
SET_DOOM_KING                     = 0x1c8
SET_RADIANT_TYPHOON               = 0x1c9
SET_DOOMZ                         = 0x1cb
SET_HECAHANDS                     = 0x1cc
SET_ENNEACRAFT                    = 0x1cd
SET_KEWL_TUNE                     = 0x1ce
SET_ECCLESIA                      = 0x1cf
SET_END_OF_THE_WORLD              = 0x1d1
SET_FAIRY_TAIL                    = 0x1d2
SET_ELFNOTE                       = 0x1d0
SET_GMX                           = 0x1d4
SET_CLOWN_CREW                    = 0x1d3
SET_BLITZCLIQUE                   = 0x1d6
SET_THEOREALIZE                   = 0x1d7
SET_ALEISTER                      = 0x1d8
SET_ANGELECHY                     = 0x1dc
SET_ZENET                         = 0x1e1
SET_TRIREALM_RIFT                 = 0x1e3
SET_RAISE_MOON                    = 0x1e4
--Released but the official English name is unconfirmed
SET_DARK_TUNER                    = 0x1d5
SET_WHITE_KNIGHT_NIGHT            = 0x1d9
SET_DAEDALUS                      = 0x1da
SET_ASHTRA                        = 0x1db
SET_ARS_MAGNA                     = 0x1dd
SET_DIACTORUS                     = 0x1de
SET_MEDIUS                        = 0x1df
SET_MASQUERADE                    = 0x1e0
SET_DOMINATORS                    = 0x1e2
--Pre-release archetypes
SET_DRAGON_CARD                   = 0x1e5
SET_SUN_GOD                       = 0x1e6
SET_THE_WINGED_DRAGON_OF_RA       = 0x1e7
SET_REINDSURM                     = 0x1e8
SET_WHITE_CROW                    = 0x1e9
SET_BUNNILLIN                     = 0x1ea
SET_SATISFACTION                  = 0x1eb
SET_PINA                          = 0x1ec
`,Pe=`--Cards with double names
CARD_MARINE_DOLPHIN         = 78734254
CARD_TWINKLE_MOSS           = 13857930

--Commonly used OCG/TCG cards
CARD_ADVANCED_DARK                   = 12644061
CARD_ALBAZ                           = 68468459
CARD_ANCIENT_FAIRY_DRAGON            = 25862681
CARD_ANCIENT_GEAR_GOLEM              = 83104731
CARD_ARGYRO_SYSTEM                   = 21887075
CARD_ASSAULT_MODE                    = 80280737
CARD_ATLANTIS_CITY_OF_THE_SEA_DRAGON = 38391684
CARD_BLACK_ROSE_DRAGON               = 73580471
CARD_BLACK_WINGED_DRAGON             = 9012916
CARD_BLUEEYES_SPIRIT                 = 59822133
CARD_BLUEEYES_W_DRAGON               = 89631139
CARD_BOX_OF_FRIENDS                  = 81587028
CARD_BUSTER_BLADER                   = 78193831
CARD_CALL_OF_THE_HAUNTED             = 97077563
CARD_CARD_ADVANCE                    = 52112003
CARD_CHIMERA_FUSION                  = 63136489
CARD_CHIMERA_MYTHICAL_BEAST          = 4796100
CARD_CLEAR_WORLD                     = 33900648
CARD_CLOCK_LIZARD                    = 51476410
CARD_CRIMSON_DRAGON                  = 63436931
CARD_CRYSTAL_GOD_TISTINA             = 86999951
CARD_CRYSTAL_TREE                    = 47408488
CARD_CYBER_DRAGON                    = 70095154
CARD_DARK_FUSION                     = 94820406
CARD_DARK_MAGICIAN                   = 46986414
CARD_DARK_MAGICIAN_GIRL              = 38033121
CARD_DARK_SANCTUARY                  = 16625614
CARD_DARK_TIME_WIZARD                = 40235813
CARD_DESTINY_BOARD                   = 94212438
CARD_DREAM_MIRROR_JOY                = 74665651
CARD_DREAM_MIRROR_TERROR             = 1050355
CARD_DREAMING_NEMLERIA               = 70155677
CARD_EHERO_BLAZEMAN                  = 63060238
CARD_ENDLESS_DARKNESS                = 101404049
CARD_EVIL_EYE_SELENE                 = 44133040
CARD_EXCHANGE_SPIRIT                 = 17484499
CARD_PRINCE_OF_FAIRIES               = 10000120
CARD_FAIRY_TALE_PROLOGUE             = 43236494
CARD_FLAME_SWORDSMAN                 = 45231177
CARD_FOSSIL_FUSION                   = 59419719
CARD_GAIA_CHAMPION                   = 66889139
CARD_GALAXYEYES_P_DRAGON             = 93717133
CARD_GOLDEN_LORD                     = 95440946
CARD_GRANDPA_DEMETTO                 = 44190146
CARD_HARMONIC_OSCILLATION            = 31531170
CARD_HARPIE_LADY                     = 76812113
CARD_HARPIE_LADY_SISTERS             = 12206212
CARD_HIDEOUT_IN_THE_SKY_COULOMB      = 37654623
CARD_INFERNOBLE_CHARLES              = 77656797
CARD_INVOCATION                      = 74063034
CARD_JACK_KNIGHT                     = 90876561
CARD_JINZO                           = 77585513
CARD_JUNK_SYNCHRON                   = 63977008
CARD_JUNK_WARRIOR                    = 60800381
CARD_KAZEJIN                         = 62340868
CARD_KING_KNIGHT                     = 64788463
CARD_KING_SARCOPHAGUS                = 16528181
CARD_KURIBOH                         = 40640057
CARD_LABRYNTH_LABYRINTH              = 33407125
CARD_LIGHT_AND_DARKNESS_RITUAL       = 33599853
CARD_LIGHT_BARRIER                   = 73206827
CARD_MACRO_COSMOS                    = 30241314
CARD_MAGICAL_MIDBREAKER              = 71650854
CARD_MAX_METALMORPH                  = 89812483
CARD_MEDIUS_THE_PURE                 = 97556336
CARD_MEMENTOAL_TECUHTLICA            = 23288411
CARD_MILLENNIUM_CROSS                = 37613663
CARD_MONSTER_REBORN                  = 83764718
CARD_MYSTICAL_SPACE_TYPHOON          = 5318639
CARD_MYUTANT_ARSENAL                 = 7574904
CARD_MYUTANT_BEAST                   = 34695290
CARD_MYUTANT_MIST                    = 61089209
CARD_NECROVALLEY                     = 47355498
CARD_NEOS                            = 89943723
CARD_NUMERON_NETWORK                 = 41418852
CARD_OBELISK                         = 10000000
CARD_OBSIDIM_ASHENED_CITY            = 3055018
CARD_ORCUSTRATED_BABEL               = 90351981
CARD_POLYMERIZATION                  = 24094653
CARD_PRANKKIDS_MEOWMU                = 25725326
CARD_PRINCESS_COLOGNE                = 75574498
CARD_PSYFRAME_DRIVER                 = 49036338
CARD_PSYFRAME_LAMBDA                 = 8802510
CARD_QUEEN_KNIGHT                    = 25652259
CARD_R_ACE_HYDRANT                   = 37617348
CARD_RA                              = 10000010
CARD_RED_DRAGON_ARCHFIEND            = 70902743
CARD_REDEYES_B_DRAGON                = 74677422
CARD_REGULUS_THE_PRINCE_OF_ENDYMION  = 96228804
CARD_REVEALER_ICEBARRIER             = 18319762
CARD_REVERSAL_OF_FATE                = 36690018
CARD_RIKKA_KONKON                    = 76869711
CARD_SALAMANGREAT_SANCTUARY          = 1295111
CARD_SANCTUARY_SKY                   = 56433456
CARD_SANGA_OF_THE_THUNDER            = 25955164
CARD_SHINING_SARCOPHAGUS             = 79791878
CARD_SKULL_SERVANT                   = 32274490
CARD_SLIFER                          = 10000020
CARD_SPIRIT_ELIMINATION              = 69832741
CARD_SPYRAL_SUPER_AGENT              = 41091257
CARD_STARDUST_DRAGON                 = 44508094
CARD_STROMBERG                       = 72283691
CARD_SUIJIN                          = 98434877
CARD_SUSHIP_SHARI                    = 24639891
CARD_SUMMON_GATE                     = 29724053
CARD_SUMMONED_SKULL                  = 70781052
CARD_SUPER_POLYMERIZATION            = 48130397
CARD_TEMPLE_OF_THE_KINGS             = 29762407
CARD_THE_IMMORTAL_SUN_GOD            = 101403051
CARD_TOON_WORLD                      = 15259703
CARD_TOY_BOX                         = 24878656
CARD_UMI                             = 22702055
CARD_UNKNOWN                         = 10000110
CARD_URSARCTIC_BIG_DIPPER            = 89264428
CARD_VALIANTS_KOENIGWISSEN           = 75952542
CARD_VALIANTS_SHINRABANSHO           = 49568943
CARD_VEIDOS_ERUPTION_DRAGON          = 78783557
CARD_VIJAM                           = 15610297
CARD_VISAS_STARFROST                 = 56099748
CARD_YUBEL                           = 78371393
CARD_ZARC                            = 13331639
CARD_ZEFRAATH                        = 29432356

--Commonly used groups of cards
CARDS_SANGA_KAZEJIN_SUIJIN  = {25955164,62340868,98434877}
CARDS_SPIRIT_MESSAGE        = {31893528,67287533,94772232,30170981}

--Commonly used Tokens
TOKEN_ADVENTURER                     = 3285552
TOKEN_BOMB                           = 22411610
TOKEN_DUAL_AVATAR_SPIRIT             = 87669905
TOKEN_ENGINE                         = 82556059
TOKEN_FIREBALL                       = 23116809
TOKEN_HAPPINA                        = 101404115
TOKEN_HIPPO                          = 11050416
TOKEN_IGNISTER                       = 11738490
TOKEN_INSECT_MONSTER                 = 91512836
TOKEN_KURIBOH                        = 40703223
TOKEN_LINK                           = 48068379
TOKEN_MECHA_PHANTOM_BEAST            = 31533705
TOKEN_MECHA_PHANTOM_BEAST_DRACOSSACK = 22110648
TOKEN_MECHA_PHANTOM_BEAST_HARRLIARD  = 20368764
TOKEN_MECHA_PHANTOM_BEAST_TETHERWOLF = 67922703
TOKEN_OJAMA                          = 29843092
TOKEN_OJAMA_DUO                      = 14470846
TOKEN_OPTION                         = 93130022
TOKEN_REPTILIANNE                    = 21179144
TOKEN_ROSE                           = 71645243
TOKEN_SHINOBIRD                      = 52900001
TOKEN_SLIME                          = 21770261
TOKEN_SWORDSOUL                      = 20001444
TOKEN_TRICKSTAR                      = 51208047
TOKEN_WORLD_LEGACY                   = 46647145

--Specific Special Summons
SUMMON_WITH_MONSTER_REBORN = 1010

--Commonly used Rush Cards
CARD_AMALILITH                 = 160428037
CARD_ALPHA_BURN_DRAKE          = 160315024
CARD_ALPHA_COUNT               = 160027003
CARD_BIG_UMI                   = 160003050
CARD_BLUETOOTH_B_DRAGON        = 160010101
CARD_CAN_D                     = 160005002
CARD_CELEB_ROSE_MAGICIAN       = 160013012
CARD_CELEB_ROSE_WITCH          = 160013011
CARD_DOOMED_BY_THE_BLACKBLIGHT = 160027066
CARD_FUSION                    = 160204050
CARD_GALACTICA_OBLIVION        = 160009002
CARD_IMAGINARY_ACTOR           = 160204006
CARD_JELLYPLUG                 = 160008006
CARD_KURIBOT                   = 160001017
CARD_LEGACY_OF_ZEIL            = 160027200 --not an actual card
CARD_LIGHTNING_VOLTCONDOR      = 160002017
CARD_MEEEG_CHAN                = 160009006
CARD_NEEDLKYRIE                = 160007001
CARD_OUTERVERSE                = 160022200 --not an actual card
CARD_PRAIME_CALL               = 160016048
CARD_PRIMA_GUITARNA            = 160001028
CARD_PRINTING_PRESSER          = 160003032
CARD_REDBOOT_B_DRAGON          = 160315001
CARD_SCOOP_SCOOTER             = 160003002
CARD_SEVENS_ROAD_MAGICIAN      = 160301001
CARD_SKYSAVIOR_LUA             = 160012021
CARD_SKYSAVIOR_SOLEIL          = 160012020
CARD_SPIRIT_STADIUM            = 160007047
CARD_STRAYNGE_CAT              = 160301010
CARD_TAMABOT                   = 160312023
CARD_TASTE_INSPECTOR           = 160007008
CARD_TRANSAMU_RAINAC           = 160425001
CARD_UNIFORM_39                = 160007028
CARD_UNIFORM_99                = 160007027
CARD_UPDATE_MAINTENANCE        = 160027049
CARD_UPSTART_GOBLIN            = 70368879

--Commonly used Skill Cards
SKILL_DARK_UNITY          = 300306009

--Commonly used counters
COUNTER_A            = 0x100e
COUNTER_BUSHIDO      = 0x3
COUNTER_EC           = 0x217
COUNTER_FEATHER      = 0x10
COUNTER_FOG          = 0x1019
COUNTER_KAIJU        = 0x37
COUNTER_PREDATOR     = 0x1041
COUNTER_RESONANCE    = 0x211
COUNTER_SIGNAL       = 0x1148
COUNTER_SPELL        = 0x1
COUNTER_VENOM        = 0x1009
`,He=`--filter for the immune effect of qli monsters
function Auxiliary.qlifilter(e,te)
	if te:IsActiveType(TYPE_MONSTER) and te:IsActivated() then
		local lv=e:GetHandler():GetLevel()
		local ec=te:GetOwner()
		if ec:IsType(TYPE_LINK) then
			return false
		elseif ec:IsType(TYPE_XYZ) then
			return ec:GetOriginalRank()<lv
		else
			return ec:GetOriginalLevel()<lv
		end
	else
		return false
	end
end
--filter for necro_valley test
function Auxiliary.nvfilter(c)
	return not c:IsHasEffect(EFFECT_NECRO_VALLEY)
end
function Auxiliary.NecroValleyFilter(f)
	return	function(target,...)
				return f(target,...) and not (target:IsHasEffect(EFFECT_NECRO_VALLEY) and Duel.IsChainDisablable(0))
			end
end

--sp_summon condition for "Gladiator Beast" monsters
function Auxiliary.gbspcon(e,tp,eg,ep,ev,re,r,rp)
	local st=e:GetHandler():GetSummonType()
	return st>=(SUMMON_TYPE_SPECIAL+100) and st<(SUMMON_TYPE_SPECIAL+150)
end

--sp_summon condition for "Evolsaur" monsters
function Auxiliary.evospcon(e,tp,eg,ep,ev,re,r,rp)
	local st=e:GetHandler():GetSummonType()
	return st>=(SUMMON_TYPE_SPECIAL+150) and st<(SUMMON_TYPE_SPECIAL+180)
end

--return if Card c was special summoned by the effect of a "Nouvelles" monster
function Card.IsNouvellesSummoned(c)
	return c:HasFlagEffect(c:GetOriginalCode())
end

--check for Spirit Elimination
function Auxiliary.SpElimFilter(c,mustbefaceup,includemzone)
	--includemzone - contains MZONE in original requirement
	--NOTE: Should only check LOCATION_MZONE+LOCATION_GRAVE
	if c:IsMonster() then
		if mustbefaceup and c:IsLocation(LOCATION_MZONE) and c:IsFacedown() then return false end
		if includemzone then return c:IsLocation(LOCATION_MZONE) or not Duel.IsPlayerAffectedByEffect(c:GetControler(),69832741) end
		if Duel.IsPlayerAffectedByEffect(c:GetControler(),69832741) then
			return c:IsLocation(LOCATION_MZONE)
		else
			return c:IsLocation(LOCATION_GRAVE)
		end
	else
		return includemzone or c:IsLocation(LOCATION_GRAVE)
	end
end

--check for Eyes Restrict equip limit
function Auxiliary.AddEREquipLimit(c,con,equipval,equipop,linkedeff,prop,resetflag,resetcount)
	local finalprop=EFFECT_FLAG_CANNOT_DISABLE
	if prop~=nil then
		finalprop=finalprop|prop
	end
	local e1=Effect.CreateEffect(c)
	if con then
		e1:SetCondition(con)
	end
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(finalprop,EFFECT_FLAG2_MAJESTIC_MUST_COPY)
	e1:SetCode(89785779)
	e1:SetLabelObject(linkedeff)
	if resetflag and resetcount then
		e1:SetReset(resetflag,resetcount)
	elseif resetflag then
		e1:SetReset(resetflag)
	end
	e1:SetValue(function(ec,c,tp) return equipval(ec,c,tp) end)
	e1:SetOperation(function(c,e,tp,tc) equipop(c,e,tp,tc) end)
	c:RegisterEffect(e1)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetProperty(finalprop&~EFFECT_FLAG_CANNOT_DISABLE,EFFECT_FLAG2_MAJESTIC_MUST_COPY)
	e2:SetCode(89785779+EFFECT_EQUIP_LIMIT)
	if resetflag and resetcount then
		e2:SetReset(resetflag,resetcount)
	elseif resetflag then
		e2:SetReset(resetflag)
	end
	c:RegisterEffect(e2)
	linkedeff:SetLabelObject(e2)
end

--Parameters:
-- c: the card that will receive the effect
-- extracat: optional, eventual extra categories for the effect. Adding CATEGORY_TODECK is not necessary
-- extrainfo: optional, eventual OperationInfo to be set in the target (see Nebula Neos)
-- extraop: optional, eventual operation to be performed if the card is returned to the ED (see Nebula Neos, NOT Magma Neos)
function Auxiliary.EnableNeosReturn(c,extracat,extrainfo,extraop,returneff)
	if not extracat then extracat=0 end
	--return
	local e1=Effect.CreateEffect(c)
	e1:SetCategory(CATEGORY_TODECK | extracat)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_F)
	e1:SetCode(EVENT_PHASE+PHASE_END)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCountLimit(1)
	e1:SetCondition(Auxiliary.NeosReturnCondition1)
	e1:SetTarget(Auxiliary.NeosReturnTarget(c,extrainfo))
	e1:SetOperation(Auxiliary.NeosReturnOperation(c,extraop))
	c:RegisterEffect(e1)
	local e2=e1:Clone()
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(0)
	e2:SetCondition(Auxiliary.NeosReturnCondition2)
	c:RegisterEffect(e2)
	if returneff then
		e1:SetLabelObject(returneff)
		e2:SetLabelObject(returneff)
	end
end
function Auxiliary.NeosReturnCondition1(e,tp,eg,ep,ev,re,r,rp)
	return not e:GetHandler():IsHasEffect(42015635)
end
function Auxiliary.NeosReturnCondition2(e,tp,eg,ep,ev,re,r,rp)
	return e:GetHandler():IsHasEffect(42015635)
end
function Auxiliary.NeosReturnTarget(c,extrainfo)
	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return true end
		Duel.SetOperationInfo(0,CATEGORY_TODECK,e:GetHandler(),1,0,0)
		if extrainfo then extrainfo(e,tp,eg,ep,ev,re,r,rp,chk) end
	end
end
function Auxiliary.NeosReturnSubstituteFilter(c)
	return c:IsCode(14088859) and c:IsAbleToRemoveAsCost()
end
function Auxiliary.NeosReturnOperation(c,extraop)
	return function(e,tp,eg,ep,ev,re,r,rp)
		local c=e:GetHandler()
		if not c:IsRelateToEffect(e) or c:IsFacedown() then return end
		local sc=Duel.GetFirstMatchingCard(Auxiliary.NecroValleyFilter(Auxiliary.NeosReturnSubstituteFilter),tp,LOCATION_GRAVE,0,nil)
		if sc and Duel.SelectYesNo(tp,aux.Stringid(14088859,0)) then
			Duel.Remove(sc,POS_FACEUP,REASON_COST)
		else
			Duel.SendtoDeck(c,nil,2,REASON_EFFECT)
		end
		if c:IsLocation(LOCATION_EXTRA) then
			if extraop then
				extraop(e,tp,eg,ep,ev,re,r,rp)
			end
		end
	end
end

--Help functions for the Salamangreats' effects
function Card.IsReincarnationSummoned(c)
	local label=0
	for _,lab in ipairs({c:GetFlagEffectLabel(CARD_SALAMANGREAT_SANCTUARY)}) do
		label = label|lab
	end
	return (label&(c:GetSummonPlayer()+1))~=0
end
local ReincarnationChecked=false
function Auxiliary.EnableCheckReincarnation(c)
	if not ReincarnationChecked then
		ReincarnationChecked=true
		local e1=Effect.GlobalEffect()
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_MATERIAL_CHECK)
		e1:SetValue(Auxiliary.ReincarnationCheckValue)
		local ge1=Effect.GlobalEffect()
		ge1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
		ge1:SetLabelObject(e1)
		ge1:SetTargetRange(0xff,0xff)
		ge1:SetTarget(Auxiliary.ReincarnationCheckTarget)
		Duel.RegisterEffect(ge1,0)
	end
end
function Auxiliary.ReincarnationCheckTarget(e,c)
	return c:IsType(TYPE_FUSION+TYPE_RITUAL+TYPE_SYNCHRO+TYPE_XYZ+TYPE_LINK)
end
function Auxiliary.ReincarnationRitualFilter(c,rc,id,tp)
	return c:IsSummonCode(rc,SUMMON_TYPE_RITUAL,tp,id) and c:IsControler(tp) and c:IsLocation(LOCATION_MZONE)
end
function Auxiliary.ReincarnationCheckValue(e,c)
	local g=c:GetMaterial()
	local id=c:GetCode()
	local tp=c:GetControler()
	local rc=false
	local label=3
	if c:IsLinkMonster() then
		rc=g:IsExists(Card.IsSummonCode,1,nil,c,SUMMON_TYPE_LINK,tp,id)
	elseif c:IsType(TYPE_FUSION) then
		rc=g:IsExists(Card.IsSummonCode,1,nil,c,SUMMON_TYPE_FUSION,tp,id)
	elseif c:IsType(TYPE_RITUAL) then
		label=0
		if g:IsExists(aux.ReincarnationRitualFilter,1,nil,c,id,0) then
			label=1
		end
		if g:IsExists(aux.ReincarnationRitualFilter,1,nil,c,id,1) then
			label=label+2
		end
		rc=label~=0
	elseif c:IsType(TYPE_SYNCHRO) then
		rc=g:IsExists(Card.IsSummonCode,1,nil,c,SUMMON_TYPE_SYNCHRO,tp,id)
	elseif c:IsType(TYPE_XYZ) then
		rc=g:IsExists(Card.IsSummonCode,1,nil,c,SUMMON_TYPE_XYZ,tp,id)
	end
	if rc then
		c:RegisterFlagEffect(CARD_SALAMANGREAT_SANCTUARY,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD,0,1,label)
	end
end

--Filter for unique on field Malefic monsters
function Auxiliary.MaleficUniqueFilter(cc)
	local mt=cc:GetMetatable()
	local t= mt.has_malefic_unique or {}
	t[cc]=true
	mt.has_malefic_unique=t
	return 	function(c)
				return not Duel.IsPlayerAffectedByEffect(c:GetControler(),75223115) and c:IsSetCard(SET_MALEFIC)
			end
end
--Procedure for Malefic monsters' Special Summon (includes handling of Malefic Paradox Gear)
function Auxiliary.AddMaleficSummonProcedure(c,code,loc,excon)
	--special summon
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE)
	e1:SetRange(LOCATION_HAND)
	e1:SetCondition(Auxiliary.MaleficSummonCondition(code,loc,excon))
	e1:SetTarget(Auxiliary.MaleficSummonTarget(code,loc))
	e1:SetOperation(Auxiliary.MaleficSummonOperation(code,loc))
	c:RegisterEffect(e1)
end
function Auxiliary.MaleficSummonFilter(c,cd)
	return ((cd and c:IsCode(cd)) or (not cd and c:IsSetCard(SET_MALEFIC))) and c:IsAbleToRemoveAsCost()
end
function Auxiliary.MaleficSummonSubstitute(c,cd,tp)
	return c:IsHasEffect(48829461,tp) and c:IsAbleToRemoveAsCost()
end
function Auxiliary.MaleficSummonCondition(cd,loc,excon)
	return 	function(e,c)
				if excon and not excon(e,c) then return false end
				if c==nil then return true end
				return Duel.GetLocationCount(c:GetControler(),LOCATION_MZONE)>0
					and (Duel.IsExistingMatchingCard(Auxiliary.MaleficSummonFilter,c:GetControler(),loc,0,1,nil,cd)
					or Duel.IsExistingMatchingCard(Auxiliary.MaleficSummonSubstitute,c:GetControler(),LOCATION_ONFIELD+LOCATION_GRAVE,0,1,nil,cd,c:GetControler()))
			end
end
function Auxiliary.MaleficSummonTarget(cd,loc)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,c)
				local g=Duel.GetMatchingGroup(Auxiliary.MaleficSummonFilter,tp,loc,0,nil,cd)
				g:Merge(Duel.GetMatchingGroup(Auxiliary.MaleficSummonSubstitute,tp,LOCATION_ONFIELD+LOCATION_GRAVE,0,nil,c:GetControler()))
				local sg=aux.SelectUnselectGroup(g,e,tp,1,1,aux.ChkfMMZ(1),1,tp,HINTMSG_REMOVE,nil,nil,true)
				if #sg>0 then
					sg:KeepAlive()
					e:SetLabelObject(sg)
					return true
				end
				return false
			end
end
function Auxiliary.MaleficSummonOperation(cd,loc)
	return	function(e,tp,eg,ep,ev,re,r,rp,c)
				local g=e:GetLabelObject()
				if not g then return end
				local tc=g:GetFirst()
				if tc:IsHasEffect(48829461,tp) then tc:IsHasEffect(48829461,tp):UseCountLimit(tp) end
				Duel.Remove(tc,POS_FACEUP,REASON_COST)
				g:DeleteGroup()
			end
end

Witchcrafter={}

Witchcrafter.DiscardCost=Cost.Replaceable(Cost.Discard(Card.IsSpell))
Witchcrafter.TributeAndDiscardCost=Cost.AND(Cost.SelfTribute,Witchcrafter.DiscardCost)

function Witchcrafter.CreateCostReplaceEffect(c)
	local e=Effect.CreateEffect(c)
	e:SetType(EFFECT_TYPE_FIELD)
	e:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e:SetCode(EFFECT_COST_REPLACE)
	e:SetTargetRange(1,0)
	e:SetValue(function(base,extracon,e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then
			local c=e:GetHandler()
			return c:IsSetCard(SET_WITCHCRAFTER) and c:IsControler(tp) and c:IsLocation(LOCATION_MZONE)
		end
		return Chain.IsTriggeringSetcode(0,SET_WITCHCRAFTER) and Chain.IsTriggeringPlayer(0,tp) and Chain.IsTriggeringLocation(0,LOCATION_MZONE)
	end)
	return e
end


--Special Summon limit for "Evil HERO" Fusion monsters
function Auxiliary.EvilHeroLimit(e,se,sp,st)
	return se:GetHandler():IsCode(CARD_DARK_FUSION) or (Duel.IsPlayerAffectedByEffect(e:GetHandlerPlayer(),SKILL_DARK_UNITY) and se:GetHandler():IsCode(CARD_SUPER_POLYMERIZATION))
		or (Duel.IsPlayerAffectedByEffect(e:GetHandlerPlayer(),EFFECT_SUPREME_CASTLE) and st&SUMMON_TYPE_FUSION==SUMMON_TYPE_FUSION)
end

function Card.AddMustBeSpecialSummonedByDarkFusion(c)
	local metatable=Duel.GetMetatable(c:GetOriginalCode())
	metatable.dark_calling=true
	--Must be Special Summoned with "Dark Fusion"
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.EvilHeroLimit)
	c:RegisterEffect(e0)
	--"Clock Lizard" check
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(CARD_CLOCK_LIZARD)
	e1:SetCondition(function(e) return not Duel.IsPlayerAffectedByEffect(e:GetHandlerPlayer(),EFFECT_SUPREME_CASTLE) end)
	e1:SetValue(1)
	c:RegisterEffect(e1)
	return e0
end
--Special Summon limit for "Fossil" Fusion monsters
function Auxiliary.FossilLimit(e,se,sp,st)
	return not e:GetHandler():IsLocation(LOCATION_EXTRA) or se:GetHandler():IsCode(CARD_FOSSIL_FUSION)
end

--Kaiju and Lava Golem-like summon procedures
function Auxiliary.AddLavaProcedure(c,required,position,filter,value,description)
	if not required or required < 1 then
		required = 1
	end
	filter = filter or Card.IsMonster
	value = value or 0
	local e1=Effect.CreateEffect(c)
	if description then
		e1:SetDescription(description)
	end
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_SPSUM_PARAM)
	e1:SetRange(LOCATION_HAND)
	e1:SetTargetRange(position,1)
	e1:SetValue(value)
	e1:SetCondition(Auxiliary.LavaCondition(required,filter))
	e1:SetTarget(Auxiliary.LavaTarget(required,filter))
	e1:SetOperation(Auxiliary.LavaOperation(required,filter))
	c:RegisterEffect(e1)
	return e1
end
function Auxiliary.LavaCheck(sg,e,tp,mg)
	return Duel.GetMZoneCount(1-tp,sg,tp)>0
end
function Auxiliary.LavaCondition(required,filter)
	return function(e,c)
		if c==nil then return true end
		local tp=c:GetControler()
		local mg=Duel.GetMatchingGroup(aux.AND(Card.IsReleasable,filter),tp,0,LOCATION_MZONE,nil)
		return aux.SelectUnselectGroup(mg,e,tp,required,required,Auxiliary.LavaCheck,0)
	end
end
function Auxiliary.LavaTarget(required,filter)
	return function(e,tp,eg,ep,ev,re,r,rp,chk,c)
		local mg=Duel.GetMatchingGroup(aux.AND(Card.IsReleasable,filter),tp,0,LOCATION_MZONE,nil)
		local g=aux.SelectUnselectGroup(mg,e,tp,required,required,Auxiliary.LavaCheck,1,tp,HINTMSG_RELEASE,nil,nil,true)
		if #g > 0 then
			g:KeepAlive()
			e:SetLabelObject(g)
			return true
		else
			return false
		end
	end
end
function Auxiliary.LavaOperation(required,filter)
	return function(e,tp,eg,ep,ev,re,r,rp,c)
		local g=e:GetLabelObject()
		Duel.Release(g,REASON_COST)
		g:DeleteGroup()
	end
end
function Auxiliary.AddKaijuProcedure(c)
	c:SetUniqueOnField(1,0,aux.FilterBoolFunction(Card.IsSetCard,SET_KAIJU),LOCATION_MZONE)
	local e1 = aux.AddLavaProcedure(c,1,POS_FACEUP_ATTACK)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_SPSUMMON_PROC)
	e2:SetRange(LOCATION_HAND)
	e2:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_SPSUM_PARAM)
	e2:SetTargetRange(POS_FACEUP_ATTACK,0)
	e2:SetCondition(Auxiliary.KaijuCondition)
	c:RegisterEffect(e2)
	return e1,e2
end
function Auxiliary.KaijuCondition(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and Duel.IsExistingMatchingCard(aux.FaceupFilter(Card.IsSetCard,SET_KAIJU),tp,0,LOCATION_MZONE,1,nil)
end
function Auxiliary.CheckStealEquip(c,e,tp)
	if c:IsFacedown() or not c:IsControlerCanBeChanged() or not c:IsControler(1-tp) then return false end
	if e:GetHandler():IsLocation(LOCATION_SZONE) then return true end --Already handled in the core
	if not Duel.IsDuelType(DUEL_TRAP_MONSTERS_NOT_USE_ZONE) and c:IsType(TYPE_TRAPMONSTER) then
		return Duel.GetLocationCount(tp,LOCATION_SZONE,tp,LOCATION_REASON_CONTROL)>0 and Duel.GetLocationCount(tp,LOCATION_SZONE,tp,0)>=2
	end
	return true
end
function Auxiliary.CheckSummonGate(tp,count)
	local tot=nil
	for _,eff in ipairs ({Duel.GetPlayerEffect(tp,CARD_SUMMON_GATE)}) do
		local val=eff:GetValue()
		if val then
			if type(val)=="function" then
				val=val(tp)
			end
			tot=tot and math.min(tot,val) or val
		end
	end
	if count then
		return not tot or tot>=count
	end
	return tot
end

--function related to Clock Lizard
function Auxiliary.addLizardCheck(c)
	--lizard check
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(CARD_CLOCK_LIZARD)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetValue(1)
	c:RegisterEffect(e1)
	return e1
end
--lizard check with a reset
function Auxiliary.createTempLizardCheck(c,filter,reset,tRange,tRange2,resetcount)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(CARD_CLOCK_LIZARD)
	e1:SetTargetRange(tRange or 0xff,tRange2 or 0)
	e1:SetReset(reset or (RESET_PHASE|PHASE_END),resetcount)
	e1:SetTarget(filter or aux.TRUE)
	e1:SetValue(1)
	return e1
end
function Auxiliary.addTempLizardCheck(c,tp,filter,reset,tRange,tRange2,resetcount)
	local e1=aux.createTempLizardCheck(c,filter,reset,tRange,tRange2,resetcount)
	Duel.RegisterEffect(e1,tp)
	return e1
end
--lizard check for cards like Yang Zing Creation
function Auxiliary.createContinuousLizardCheck(c,location,filter,tRange,tRange2)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(CARD_CLOCK_LIZARD)
	e1:SetTargetRange(tRange or 0xff,tRange2 or 0)
	e1:SetRange(location)
	e1:SetTarget(filter or aux.TRUE)
	e1:SetValue(1)
	return e1
end
function Auxiliary.addContinuousLizardCheck(c,location,filter,tRange,tRange2)
	local e1=aux.createContinuousLizardCheck(c,location,filter,tRange,tRange2)
	c:RegisterEffect(e1)
	return e1
end

--Discard and/or send to GY cost for Ice Barrier Monsters, support for Mirror Master of the Ice Barrier
function Auxiliary.IceBarrierDiscardFilter(c,tp)
	return c:IsHasEffect(EFFECT_ICEBARRIER_REPLACE,tp) and c:IsAbleToRemoveAsCost()
end
function Auxiliary.IceBarrierDiscardGroup(minc)
	return function(sg,e,tp,mg)
		return sg:FilterCount(Auxiliary.IceBarrierDiscardFilter,nil,tp)<=1 and #sg>=minc
	end
end
function Auxiliary.IceBarrierDiscardCost(f,discard,minc,maxc)
	local fliter=discard and Card.IsDiscardable or Card.IsAbleToGraveAsCost
	if f then fliter=aux.AND(f,fliter) end
	if not minc then minc=1 end
	if not maxc then maxc=1 end
	local rescon=Auxiliary.IceBarrierDiscardGroup(minc)
	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.IsExistingMatchingCard(fliter,tp,LOCATION_HAND,0,minc,nil) or Duel.IsExistingMatchingCard(Auxiliary.IceBarrierDiscardFilter,tp,LOCATION_GRAVE,0,1,nil,tp) end
		local g=Duel.GetMatchingGroup(fliter,tp,LOCATION_HAND,0,nil)
		g:Merge(Duel.GetMatchingGroup(Auxiliary.IceBarrierDiscardFilter,tp,LOCATION_GRAVE,0,nil,tp))
		local sg=Auxiliary.SelectUnselectGroup(g,e,tp,minc,maxc,rescon,1,tp,Auxiliary.Stringid(CARD_REVEALER_ICEBARRIER,1))
		local rm=0
		if sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_ICEBARRIER_REPLACE,tp) then
			local te=sg:Filter(Card.IsHasEffect,nil,EFFECT_ICEBARRIER_REPLACE)
			te:GetFirst():GetCardEffect(EFFECT_ICEBARRIER_REPLACE):UseCountLimit(tp)
			rm=Duel.Remove(te,POS_FACEUP,REASON_COST)
			sg:Sub(te)
		end
		if #sg>0 then
			if discard then
				return Duel.SendtoGrave(sg,REASON_COST+REASON_DISCARD) + rm
			else
				return Duel.SendtoGrave(sg,REASON_COST) + rm
			end
		else
			return rm
		end
	end
end

-- Description: Checks for whether the equip card still has the equip effect once it reaches SZONE
-- This is used to correct the interaction between Phantom of Chaos (or alike) and any monsters that equip themselves to another
function Auxiliary.ZWEquipLimit(tc,te)
	return function(e,c)
		if c~=tc then return false end
		local effs={e:GetHandler():GetCardEffect(75402014+EFFECT_EQUIP_LIMIT)}
		for _,eff in ipairs(effs) do
			if eff==te then return true end
		end
		return false
	end
end
-- Description: Operation of equipping a card to another by its own effect and registering equip limit, used with aux.AddZWEquipLimit
-- c - equip card
-- e - usually linkedeffect
-- tp - trigger player
-- tc - equip target
-- code - used if a flag effect needs to be registered
-- previousPos - boolean, determine whether the equip card will use its Position from the previous location, default to true
function Auxiliary.EquipAndLimitRegister(c,e,tp,tc,code,previousPos)
	if not Duel.Equip(tp,c,tc,previousPos==nil and true or previousPos) then return false end
	--Add Equip limit
	if code then
		tc:RegisterFlagEffect(code,RESET_EVENT+RESETS_STANDARD,0,0)
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_EQUIP_LIMIT)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	e1:SetValue(Auxiliary.ZWEquipLimit(tc,e:GetLabelObject()))
	c:RegisterEffect(e1)
	return true
end
-- Description: Equip Limit Proc for cards that equip themselves to another card
-- con - condition for when the card can equip to another 'f(e)'
-- equipval - filter for the equip target
-- equipop - what happens when the card is equipped to the target
-- (tc is equip target, c is equip card)
-- linkedeffect - usually the effect of Card c that equips, this ensures Phantom of Chaos handling
-- prop - extra effect properties
-- resetflag/resetcount - resets
function Auxiliary.AddZWEquipLimit(c,con,equipval,equipop,linkedeff,prop,resetflag,resetcount)
	local finalprop=prop and prop|EFFECT_FLAG_CANNOT_DISABLE or EFFECT_FLAG_CANNOT_DISABLE
	local e1=Effect.CreateEffect(c)
	if con then
		e1:SetCondition(con)
	end
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(finalprop,EFFECT_FLAG2_MAJESTIC_MUST_COPY)
	e1:SetCode(75402014)
	e1:SetLabelObject(linkedeff)
	if resetflag and resetcount then
		e1:SetReset(resetflag,resetcount)
	elseif resetflag then
		e1:SetReset(resetflag)
	end
	e1:SetValue(function(tc,c,tp) return equipval(tc,c,tp) end)
	e1:SetOperation(function(c,e,tp,tc) equipop(c,e,tp,tc) end)
	c:RegisterEffect(e1)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetProperty(finalprop&~EFFECT_FLAG_CANNOT_DISABLE,EFFECT_FLAG2_MAJESTIC_MUST_COPY)
	e2:SetCode(75402014+EFFECT_EQUIP_LIMIT)
	if resetflag and resetcount then
		e2:SetReset(resetflag,resetcount)
	elseif resetflag then
		e2:SetReset(resetflag)
	end
	c:RegisterEffect(e2)
	linkedeff:SetLabelObject(e2)
end

-- Amazement and Ɐttraction helper functions
AA = {}
function AA.eqtgfilter(c,tp)
	return c:IsFaceup() and (c:IsSetCard(SET_AMAZEMENT) or (not c:IsControler(tp)))
end
function AA.eqtg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsLocation(LOCATION_MZONE) and AA.eqtgfilter(chkc,tp) end
	if chk==0 then
		return e:IsHasType(EFFECT_TYPE_ACTIVATE) and
			   Duel.IsExistingTarget(AA.eqtgfilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,nil,tp)
	end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
	Duel.SelectTarget(tp,AA.eqtgfilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,1,nil,tp)
	Duel.SetOperationInfo(0,CATEGORY_EQUIP,e:GetHandler(),1,0,0)
end
function AA.eqlim(e,c)
	return c:GetControler()==e:GetHandlerPlayer() or e:GetHandler():GetEquipTarget()==c
end
function AA.eqop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if (not c:IsLocation(LOCATION_SZONE)) or (not c:IsRelateToEffect(e)) or c:IsStatus(STATUS_LEAVE_CONFIRMED) then return end
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) and tc:IsFaceup() then
		Duel.Equip(tp,c,tc)
		local e1=Effect.CreateEffect(c)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_EQUIP_LIMIT)
		e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
		e1:SetValue(AA.eqlim)
		e1:SetReset(RESET_EVENT|RESETS_STANDARD)
		c:RegisterEffect(e1)
	else
		c:CancelToGrave(false)
	end
end
-- Description: Add equip effect that "Ɐttraction" traps share to a card, effect text being:
-- Target 1 "Amazement" monster you control or 1 face-up monster your opponent controls; equip this card to it.
-- Parameter:
-- c - The card to add the effect to.
function Auxiliary.AddAttractionEquipProc(c)
	--Equip this card to 1 monster
	local e1=Effect.CreateEffect(c)
	e1:SetCategory(CATEGORY_EQUIP)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e1:SetCost(aux.RemainFieldCost)
	e1:SetTarget(AA.eqtg)
	e1:SetOperation(AA.eqop)
	c:RegisterEffect(e1)
end
--Returns if the card is equipped and if the equipped monster is controlled by the player (self=true) or by the opponent (self=false)
function Auxiliary.AttractionEquipCon(self)
	return function(e)
		local et=e:GetHandler():GetEquipTarget()
		return et and (et:GetControler()==e:GetHandlerPlayer())==self
	end
end
function AA.eqsfilter(c,tp)
	return c:IsSetCard(SET_ATTRACTION) and c:IsTrap() and c:GetEquipTarget() and
		   Duel.IsExistingMatchingCard(AA.eqmfilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,c:GetEquipTarget(),tp)
end
function AA.eqmfilter(c,tp)
	return c:IsFaceup() and (c:IsSetCard(SET_AMAZEMENT) or (not c:IsControler(tp)))
end
function AA.qeqetg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return false end
	if chk==0 then return Duel.IsExistingTarget(AA.eqsfilter,tp,LOCATION_SZONE,0,1,nil,tp) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_TARGET)
	Duel.SelectTarget(tp,AA.eqsfilter,tp,LOCATION_SZONE,0,1,1,nil,tp)
end
function AA.qeqeop(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetTargetCards(e):GetFirst()
	if not tc then return end
	local mg=Duel.GetMatchingGroup(AA.eqmfilter,tp,LOCATION_MZONE,LOCATION_MZONE,tc:GetEquipTarget(),tp)
	if #mg==0 then return end
	local mc=mg:Select(tp,1,1,nil):GetFirst()
	if tc:IsFaceup() and tc:IsRelateToEffect(e) and
	   mc:IsFaceup() then Duel.Equip(tp,tc,mc) end
end
-- Description: adds the following effect to a card:
--(Quick Effect): You can target 1 of your "Ɐttraction" Traps that is equipped to a monster; equip it to 1 "Amazement" monster you control or 1 face-up monster your opponent controls.
-- c - The card to add the effect to.
-- id - The id of the card used for the HOPT clause.
function Auxiliary.AddAmazementQuickEquipEffect(c,id)
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetType(EFFECT_TYPE_QUICK_O)
	e2:SetCode(EVENT_FREE_CHAIN)
	e2:SetRange(LOCATION_MZONE)
	e2:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e2:SetCountLimit(1,id)
	e2:SetTarget(AA.qeqetg)
	e2:SetOperation(AA.qeqeop)
	c:RegisterEffect(e2)
end


SForce={}
do
	local function cost_filter(c)
		return c:IsSetCard(SET_S_FORCE) and c:IsAbleToRemoveAsCost()
	end

	SForce.BanishCost=Cost.Replaceable(function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.IsExistingMatchingCard(cost_filter,tp,LOCATION_HAND,0,1,nil) end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
		local rg=Duel.SelectMatchingCard(tp,cost_filter,tp,LOCATION_HAND,0,1,1,nil)
		Duel.Remove(rg,POS_FACEUP,REASON_COST)
	end)

	local function column_filter(c,tp)
		return c:IsSetCard(SET_S_FORCE) and c:IsMonster() and c:IsControler(tp) and c:IsFaceup()
	end

	function SForce.ColumnTarget(e,cc)
		return cc:GetColumnGroup():IsExists(column_filter,1,cc,e:GetHandlerPlayer())
	end
end

Ursarctic={}
do
	local function spcostfilter(c)
		return c:IsLevelAbove(7) and c:IsLocation(LOCATION_HAND)
	end

	local function spcost(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return Duel.CheckReleaseGroupCost(tp,spcostfilter,1,true,nil,c) end
		local g=Duel.SelectReleaseGroupCost(tp,spcostfilter,1,1,true,nil,c)
		Duel.Release(g,REASON_COST)
	end

	local function sptg(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
			and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
		Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,tp,0)
	end

	local function spop(id)
		return function(e,tp,eg,ep,ev,re,r,rp)
			local c=e:GetHandler()
			if c:IsRelateToEffect(e) then
				Duel.SpecialSummon(c,0,tp,tp,false,false,POS_FACEUP)
			end
			--You cannot Special Summon for the rest of this turn, except monsters with a Level
			local e1=Effect.CreateEffect(c)
			e1:SetDescription(aux.Stringid(id,1))
			e1:SetType(EFFECT_TYPE_FIELD)
			e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
			e1:SetCode(EFFECT_CANNOT_SPECIAL_SUMMON)
			e1:SetTargetRange(1,0)
			e1:SetTarget(function(e,c) return not c:IsLevelAbove(0) end)
			e1:SetReset(RESET_PHASE|PHASE_END)
			Duel.RegisterEffect(e1,tp)
		end
	end

	function Ursarctic.CreateSpSummonQuickEffect(c,id)
		--During the Main Phase (Quick Effect): You can Tribute 1 other Level 7 or higher monster from your hand; Special Summon this card from your hand, also you cannot Special Summon for the rest of this turn, except monsters with a Level
		local e1=Effect.CreateEffect(c)
		e1:SetDescription(aux.Stringid(id,0))
		e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
		e1:SetType(EFFECT_TYPE_QUICK_O)
		e1:SetCode(EVENT_FREE_CHAIN)
		e1:SetRange(LOCATION_HAND)
		e1:SetCountLimit(1,id)
		e1:SetCondition(function() return Duel.IsMainPhase() end)
		e1:SetCost(Cost.Replaceable(spcost))
		e1:SetTarget(sptg)
		e1:SetOperation(spop(id))
		e1:SetHintTiming(0,TIMING_MAIN_END|TIMINGS_CHECK_MONSTER)
		return e1
	end

	function Ursarctic.AddSpSummonQuickEffect(c,...)
		c:RegisterEffect(Ursarctic.CreateSpSummonQuickEffect(c,...))
	end
end

function Auxiliary.DoubleSnareValidity(c,range,property)
	if c then
		if not property then property=0 end
		local eff=Effect.CreateEffect(c)
		eff:SetType(EFFECT_TYPE_SINGLE)
		eff:SetProperty(EFFECT_FLAG_CANNOT_DISABLE|EFFECT_FLAG_SINGLE_RANGE|property)
		eff:SetRange(range)
		eff:SetCode(3682106)
		c:RegisterEffect(eff)
	end
end
--Standard target and operation functions for the "Cyberdark" effects that Trigger on Normal/Special Summon (also see "Cyberdark World")
Cyberdark={}
function Cyberdark.EquipFilter(f)
	return	function(c,tp)
				return c:CheckUniqueOnField(tp) and not c:IsForbidden() and (not f or f(c))
			end
end
function Cyberdark.EquipTarget(f,targets,mandatory)
	f=Cyberdark.EquipFilter(f)
	if targets then
		return Cyberdark.EquipTarget_TG(f,mandatory)
	else
		return Cyberdark.EquipTarget_NTG(f,mandatory)
	end
end
function Cyberdark.EquipOperation(f,op,targets)
	f=Cyberdark.EquipFilter(f)
	if targets then
		return Cyberdark.EquipOperation_TG(f,op)
	else
		return Cyberdark.EquipOperation_NTG(f,op)
	end
end
function Cyberdark.EquipTarget_TG(f,mandatory)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
		local wc=Duel.IsPlayerAffectedByEffect(tp,EFFECT_CYBERDARK_WORLD)
		if chkc then return chkc:IsLocation(LOCATION_GRAVE) and (wc or chkc:IsControler(tp)) and f(chkc,tp) end
		local loc=0
		if wc then loc=LOCATION_GRAVE end
		if chk==0 then return mandatory or (Duel.GetLocationCount(tp,LOCATION_SZONE)>0 and Duel.IsExistingTarget(f,tp,LOCATION_GRAVE,loc,1,nil,tp)) end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
		local g=Duel.SelectTarget(tp,f,tp,LOCATION_GRAVE,loc,1,1,nil,tp)
		Duel.SetOperationInfo(0,CATEGORY_LEAVE_GRAVE,g,1,0,0)
		Duel.SetOperationInfo(0,CATEGORY_EQUIP,g,1,0,0)
	end
end
function Cyberdark.EquipTarget_NTG(f,mandatory)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk)
		local wc=Duel.IsPlayerAffectedByEffect(tp,EFFECT_CYBERDARK_WORLD)
		local loc,player=0,tp
		if wc then
			loc=LOCATION_GRAVE
			player=PLAYER_ALL
		end
		if chk==0 then return mandatory or (Duel.GetLocationCount(tp,LOCATION_SZONE)>0 and Duel.IsExistingMatchingCard(f,tp,LOCATION_GRAVE,loc,1,nil,tp)) end
		Duel.SetOperationInfo(0,CATEGORY_LEAVE_GRAVE,nil,1,player,0)
		Duel.SetOperationInfo(0,CATEGORY_EQUIP,nil,1,player,LOCATION_GRAVE)
	end
end
function Cyberdark.EquipOperation_TG(f,op)
	return	function(e,tp,eg,ep,ev,re,r,rp)
		if Duel.GetLocationCount(tp,LOCATION_SZONE)<=0 then return end
		local c=e:GetHandler()
		if c:IsFacedown() or not c:IsRelateToEffect(e) then return end
		local tc=Duel.GetFirstTarget()
		if tc and tc:IsRelateToEffect(e) and f(tc,tp) then
			op(c,e,tp,tc)
		end
	end
end
function Cyberdark.EquipOperation_NTG(f,op)
	return	function(e,tp,eg,ep,ev,re,r,rp)
		if Duel.GetLocationCount(tp,LOCATION_SZONE)<=0 then return end
		local c=e:GetHandler()
		if c:IsFacedown() or not c:IsRelateToEffect(e) then return end
		local wc=Duel.IsPlayerAffectedByEffect(tp,EFFECT_CYBERDARK_WORLD)
		local loc=0
		if wc then loc=LOCATION_GRAVE end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
		local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(f),tp,LOCATION_GRAVE,loc,1,1,nil,tp)
		local tc=g:GetFirst()
		if tc then
			op(c,e,tp,tc)
		end
	end
end

Drytron={}
do
	local function tribute_cost_filter(c,tp)
		return ((c:IsSetCard(SET_DRYTRON) and c:IsMonster()) or c:IsRitualMonster()) and (c:IsControler(tp) or c:IsFaceup())
			and Duel.GetMZoneCount(tp,c)>0
	end

	local function tribute_base_cost(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return Duel.CheckReleaseGroupCost(tp,tribute_cost_filter,1,true,nil,c,tp) end
		local sg=Duel.SelectReleaseGroupCost(tp,tribute_cost_filter,1,1,true,nil,c,tp)
		Duel.Release(sg,REASON_COST)
	end

	local function extracon(base,e,tp,eg,ep,ev,re,r,rp)
		return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
	end

	local function tribute_extra_cost(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		local id=c:GetOriginalCode()
		if chk==0 then return Duel.GetCustomActivityCount(id,tp,ACTIVITY_SPSUMMON)==0 end
		--You cannot Special Summon monsters, except monsters that cannot be Normal Summoned/Set, the turn you activate this effect
		local e1=Effect.CreateEffect(c)
		e1:SetDescription(aux.Stringid(id,1))
		e1:SetType(EFFECT_TYPE_FIELD)
		e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_OATH+EFFECT_FLAG_CLIENT_HINT)
		e1:SetCode(EFFECT_CANNOT_SPECIAL_SUMMON)
		e1:SetTargetRange(1,0)
		e1:SetTarget(function(e,c) return c:IsSummonableCard() end)
		e1:SetReset(RESET_PHASE|PHASE_END)
		Duel.RegisterEffect(e1,tp)
	end

	Drytron.TributeCost=Cost.AND(Cost.Replaceable(tribute_base_cost,extracon),tribute_extra_cost)
end

--[[
	Effect.CreateMysteruneQPEffect(c,id,[uniquecat,uniquetg,uniqueop,rmcount,uniqueprop,uniquecode])

	Creates an activation Effect object for the "Mysterune" Quick-Play Spells.

	Card c: the owner of the Effect
	int id: the card ID used for the HOPT restriction and strings
	int uniquecat: the category of the unique effect
	function uniquetg: the unique effect's target function, excluding the banishment handling
	function uniqueop: the unique effect's operation function, excluding the banishment handling,
		the function must return true to proceed to the banishment part
	int|function rmcount: the amount of cards to be banished from the opponent's deck if op is chosen,
		can be a function with the signature (e,tp,eg,ep,ev,re,r,rp)
	int uniqueprop: additional Effect properties if the unique effect is chosen
	int uniquecode: a separate timing where the unique effect can be activated (instead of FREE_CHAIN)
		if provided, the function will return the two Effect objects separately (unique effect first)
--]]
Effect.CreateMysteruneQPEffect = (function()
	local function skipop(e,tp,eg,ep,ev,re,r,rp)
		if not e:IsHasType(EFFECT_TYPE_ACTIVATE) then return end
		-- Skip next Battle Phase
		local e1=Effect.CreateEffect(e:GetHandler())
		e1:SetType(EFFECT_TYPE_FIELD)
		e1:SetCode(EFFECT_SKIP_BP)
		e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
		e1:SetTargetRange(1,0)
		if Duel.IsTurnPlayer(tp) and Duel.IsBattlePhase() then
			e1:SetLabel(Duel.GetTurnCount())
			e1:SetCondition(function(e) return Duel.GetTurnCount()~=e:GetLabel() end)
			e1:SetReset(RESET_PHASE+PHASE_BATTLE+RESET_SELF_TURN,2)
		else
			e1:SetReset(RESET_PHASE+PHASE_BATTLE+RESET_SELF_TURN,1)
		end
		Duel.RegisterEffect(e1,tp)
	end

	local function spfilter(c,e,tp)
		return c:IsSetCard(SET_RUNICK) and c:IsCanBeSpecialSummoned(e,0,tp,false,false)
			and Duel.GetLocationCountFromEx(tp,tp,nil,c,ZONES_EMZ)>0
	end

	local function sptg(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.IsExistingMatchingCard(spfilter,tp,LOCATION_EXTRA,0,1,nil,e,tp) end
		Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_EXTRA)
	end

	local function spop(e,tp,eg,ep,ev,re,r,rp)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
		local g=Duel.SelectMatchingCard(tp,spfilter,tp,LOCATION_EXTRA,0,1,1,nil,e,tp)
		if #g>0 then
			Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP,ZONES_EMZ)
		end
		skipop(e,tp,eg,ep,ev,re,r,rp)
	end

	local function rmtg(e,tp,eg,ep,ev,re,r,rp,chk,uniquetg,rmcount)
		local ct=type(rmcount)=="number" and rmcount or rmcount(e,tp,eg,ep,ev,re,r,rp)
		if chk==0 then return (not uniquetg or uniquetg(e,tp,eg,ep,ev,re,r,rp,0)) and ct>0
			and Duel.IsPlayerCanRemove(tp) and Duel.GetFieldGroupCount(tp,0,LOCATION_DECK)>=ct end
		if uniquetg then uniquetg(e,tp,eg,ep,ev,re,r,rp,1) end
		if ct>0 then Duel.SetOperationInfo(0,CATEGORY_REMOVE,nil,ct,1-tp,LOCATION_DECK) end
	end

	local function rmop(e,tp,eg,ep,ev,re,r,rp,uniqueop,rmcount)
		if (not uniqueop or uniqueop(e,tp,eg,ep,ev,re,r,rp)) and Duel.IsPlayerCanRemove(tp) then
			local ct=type(rmcount)=="number" and rmcount or rmcount(e,tp,eg,ep,ev,re,r,rp)
			local rg=Duel.GetDecktopGroup(1-tp,ct)
			if #rg>0 then
				Duel.DisableShuffleCheck()
				if uniqueop then Duel.BreakEffect() end -- don't break effect if we're only banishing
				Duel.Remove(rg,POS_FACEUP,REASON_EFFECT)
			end
		end
		skipop(e,tp,eg,ep,ev,re,r,rp)
	end

	local function choicetg(id,uniquecat,uniquetg,uniqueop,rmcount,uniqueprop)
		return function(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
			if chkc then return uniquetg and uniquetg(e,tp,eg,ep,ev,re,r,rp,chk,chkc) end
			local b1=rmtg(e,tp,eg,ep,ev,re,r,rp,0,uniquetg,rmcount)
			local b2=sptg(e,tp,eg,ep,ev,re,r,rp,0)
			if chk==0 then return b1 or b2 end
			local sel=Duel.SelectEffect(tp,
				{b1,aux.Stringid(id,0)},
				{b2,aux.Stringid(id,1)})
			if sel==1 then
				if uniqueprop then e:SetProperty(uniqueprop) end
				e:SetCategory(uniquecat|CATEGORY_REMOVE)
				rmtg(e,tp,eg,ep,ev,re,r,rp,1,uniquetg,rmcount)
				e:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
					rmop(e,tp,eg,ep,ev,re,r,rp,uniqueop,rmcount)
				end)
			elseif sel==2 then
				e:SetCategory(CATEGORY_SPECIAL_SUMMON)
				e:SetProperty(0)
				sptg(e,tp,eg,ep,ev,re,r,rp,1)
				e:SetOperation(spop)
			else
				e:SetCategory(0)
				e:SetProperty(0)
				e:SetOperation(nil)
			end
		end
	end

	return function(c,id,uniquecat,uniquetg,uniqueop,rmcount,uniqueprop,uniquecode)
		uniquecat=uniquecat or 0
		rmcount=rmcount or 0
		local e1=Effect.CreateEffect(c)
		e1:SetType(EFFECT_TYPE_ACTIVATE)
		e1:SetCode(EVENT_FREE_CHAIN)
		e1:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_END_PHASE)
		e1:SetCountLimit(1,id,EFFECT_COUNT_CODE_OATH)
		if uniquecode then
			-- have the unique effect as separate
			local e0=Effect.CreateEffect(c)
			e0:SetDescription(aux.Stringid(id,0))
			e0:SetCategory(uniquecat|CATEGORY_REMOVE)
			e0:SetType(EFFECT_TYPE_ACTIVATE)
			e0:SetCode(uniquecode)
			e0:SetCountLimit(1,id,EFFECT_COUNT_CODE_OATH)
			if uniqueprop then
				e0:SetProperty(uniqueprop)
			end
			e0:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
				if chkc then return uniquetg and uniquetg(e,tp,eg,ep,ev,re,r,rp,chk,chkc) end
				if chk==0 then return rmtg(e,tp,eg,ep,ev,re,r,rp,0,uniquetg,rmcount) end
				rmtg(e,tp,eg,ep,ev,re,r,rp,1,uniquetg,rmcount)
			end)
			e0:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
				rmop(e,tp,eg,ep,ev,re,r,rp,uniqueop,rmcount)
			end)
			-- complete the Special Summon effect
			e1:SetDescription(aux.Stringid(id,1))
			e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
			e1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk)
				if chk==0 then return sptg(e,tp,eg,ep,ev,re,r,rp,chk) end
				Duel.Hint(HINT_OPSELECTED,1-tp,e:GetDescription())
				sptg(e,tp,eg,ep,ev,re,r,rp,chk)
			end)
			e1:SetOperation(spop)
			return e0,e1
		else
			e1:SetTarget(choicetg(id,uniquecat,uniquetg,uniqueop,rmcount,uniqueprop))
			return e1
		end
	end
end)()

Vernusylph={}
do
	local stringbase=9350312 -- use strings from "Flourishing Hils" so they don't need to be stored in every card

	local function spcostfilter(c)
		return (c:IsMonster() or c:IsSetCard(SET_VERNUSYLPH)) and c:IsDiscardable()
	end

	local function spcost(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return c:IsDiscardable() and Duel.IsExistingMatchingCard(spcostfilter,tp,LOCATION_HAND,0,1,c) end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DISCARD)
		local g=Duel.SelectMatchingCard(tp,spcostfilter,tp,LOCATION_HAND,0,1,1,c)
		Duel.SendtoGrave(g+c,REASON_COST+REASON_DISCARD)
	end

	local function spfilter(c,e,tp,code)
		return c:IsAttribute(ATTRIBUTE_EARTH) and c:IsCanBeSpecialSummoned(e,0,tp,false,false) and not (code and c:IsCode(code))
	end

	local function spop(uniqueop,e,tp,eg,ep,ev,re,r,rp)
		local proceed,exemptID=uniqueop(e,tp,eg,ep,ev,re,r,rp)
		if proceed and Duel.GetLocationCount(tp,LOCATION_MZONE)>0
			and Duel.IsExistingMatchingCard(aux.NecroValleyFilter(spfilter),tp,LOCATION_GRAVE,0,1,nil,e,tp,exemptID)
			and Duel.SelectYesNo(tp,aux.Stringid(stringbase,1)) then
			Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
			local sg=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(spfilter),tp,LOCATION_GRAVE,0,1,1,nil,e,tp,exemptID)
			if #sg>0 then
				Duel.BreakEffect()
				Duel.SpecialSummon(sg,0,tp,tp,false,false,POS_FACEUP)
			end
		end
		-- Cannot activate monster effects, except EARTH monsters'
		local e1=Effect.CreateEffect(e:GetHandler())
		e1:SetDescription(aux.Stringid(stringbase,2))
		e1:SetType(EFFECT_TYPE_FIELD)
		e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
		e1:SetCode(EFFECT_CANNOT_ACTIVATE)
		e1:SetTargetRange(1,0)
		e1:SetValue(function(e,re) return re:IsMonsterEffect() and re:GetHandler():IsAttributeExcept(ATTRIBUTE_EARTH) end)
		e1:SetReset(RESET_PHASE|PHASE_END)
		Duel.RegisterEffect(e1,tp)
	end


	--[[
		Creates an ignition Effect object for the "Vernusylph" effects that
		discard themselves and another card from the hand.
		Includes handling for "Vernusylph Corolla" cost replacement.

		Card c: the owner of the Effect
		int id: the card ID used for the HOPT restriction and strings
		int desc: the string ID of the effect description (will also be used for the limitcount code)
		int uniquecat: the category of the unique effect
		function uniquetg: the target function for the effect
		function uniqueop: the unique effect's operation function, excluding the special summoning and lingering restriction,
			the function must return true to proceed to the special summon,
			it can also return an optional passcode (int) which will be excluded from the special summon
	--]]

	function Vernusylph.CreateSpSummonEffect(c,id,desc,uniquecat,uniquetg,uniqueop)
		local e1=Effect.CreateEffect(c)
		e1:SetDescription(aux.Stringid(id,desc))
		e1:SetCategory(uniquecat|CATEGORY_SPECIAL_SUMMON)
		e1:SetType(EFFECT_TYPE_IGNITION)
		e1:SetRange(LOCATION_HAND)
		e1:SetCountLimit(1,{id,desc})
		e1:SetCost(Cost.Replaceable(spcost))
		e1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk)
			if chk==0 then return uniquetg(e,tp,eg,ep,ev,re,r,rp,chk) end
			uniquetg(e,tp,eg,ep,ev,re,r,rp,chk)
			Duel.SetPossibleOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
		end)
		e1:SetOperation(function(...) spop(uniqueop,...) end)
		return e1
	end

	function Vernusylph.AddSpSummonEffect(c,...)
		c:RegisterEffect(Vernusylph.CreateSpSummonEffect(c,...))
	end
end

--[[
	Handles the additional destruction effect for
	"Welcome Labrynth" Normal Traps given by "Labrynth Labyrinth"
--]]
function Auxiliary.WelcomeLabrynthTrapDestroyOperation(e,tp)
	local c=e:GetHandler()
	local addeff=Duel.IsPlayerAffectedByEffect(tp,CARD_LABRYNTH_LABYRINTH)
	if not (addeff and addeff:CheckCountLimit(tp)
		and e:IsHasType(EFFECT_TYPE_ACTIVATE) and e:GetActiveType()==TYPE_TRAP
		and c:IsSetCard(SET_WELCOME_LABRYNTH) and not c:IsStatus(STATUS_ACT_FROM_HAND)
		and Duel.IsExistingMatchingCard(nil,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,c)
		and Duel.SelectYesNo(tp,aux.Stringid(CARD_LABRYNTH_LABYRINTH,1))) then return end
	addeff:UseCountLimit(tp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,nil,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,1,c)
	if #g>0 then
		Duel.HintSelection(g,true)
		Duel.BreakEffect()
		Duel.Destroy(g,REASON_EFFECT)
	end
end

-- checks if \`c\` can be used as cost by \`tp\` for "Rikka" cards that tribute Plant monsters
function Card.IsRikkaReleasable(c,tp)
	return c:IsRace(RACE_PLANT) or (c:IsControler(1-tp) and c:IsHasEffect(CARD_RIKKA_KONKON))
end


Arcana={}
-- checks if the player is affected by the effect of light barrier, in which case it doens't perform the coin toss
-- but lets the player choose, otherwise it performs a normal coin toss
function Arcana.TossCoin(c,tp)
	if not Duel.IsPlayerAffectedByEffect(tp,CARD_LIGHT_BARRIER) then return Duel.TossCoin(tp,1) end
	local op=Duel.SelectOption(tp,aux.GetCoinEffectHintString(COIN_HEADS),aux.GetCoinEffectHintString(COIN_TAILS))
	if op==0 then return COIN_HEADS end
	return COIN_TAILS
end
function Arcana.RegisterCoinResult(c,coin)
	c:RegisterFlagEffect(CARD_REVERSAL_OF_FATE,RESET_EVENT+RESETS_STANDARD,EFFECT_FLAG_CLIENT_HINT,1,coin,aux.GetCoinEffectHintString(coin))
end
function Arcana.GetCoinResult(c)
	return c:GetFlagEffectLabel(CARD_REVERSAL_OF_FATE)
end
function Arcana.SetCoinResult(c,coin)
	return c:SetFlagEffectLabel(CARD_REVERSAL_OF_FATE,coin)
end

Infernoid={}
local InfernoidInt={}
function InfernoidInt.spfilter(c)
	return c:IsSetCard(SET_INFERNOID) and c:IsMonster() and c:IsAbleToRemoveAsCost()
end
function InfernoidInt.getLocations(c,tp)
	local locations=LOCATION_HAND
	if Duel.IsPlayerAffectedByEffect(tp,69832741) then
		locations=locations|LOCATION_MZONE
	elseif c:IsHasEffect(34822850) then
		locations=locations|LOCATION_GRAVE|LOCATION_MZONE
	else
		locations=locations|LOCATION_GRAVE
	end
	return locations
end
function InfernoidInt.summonCondition(monstersToBanish)
	return function(e,c)
		if c==nil then return true end
		local tp=c:GetControler()
		local sum=Duel.GetMatchingGroup(aux.FaceupFilter(Card.IsType,TYPE_EFFECT),tp,LOCATION_MZONE,0,nil):GetSum(function(c)
			return c:IsType(TYPE_XYZ) and c:GetRank() or c:GetLevel()
		end)
		if sum>8 then return false end
		local locations=InfernoidInt.getLocations(c,tp)
		if (locations&LOCATION_MZONE)==0 then
			local ft=Duel.GetLocationCount(tp,LOCATION_MZONE)
			return ft>0 and Duel.IsExistingMatchingCard(InfernoidInt.spfilter,tp,locations,0,monstersToBanish,c)
		else
			return aux.SelectUnselectGroup(Duel.GetMatchingGroup(InfernoidInt.spfilter,tp,locations,0,c),e,tp,monstersToBanish,monstersToBanish,aux.ChkfMMZ(1),0)
		end
	end
end
function InfernoidInt.summonTarget(monstersToBanish)
	return function(e,tp,eg,ep,ev,re,r,rp,c)
		local c=e:GetHandler()
		local locations=InfernoidInt.getLocations(c,tp)
		local mg=Duel.GetMatchingGroup(InfernoidInt.spfilter,tp,locations,0,c)
		local g=aux.SelectUnselectGroup(mg,e,tp,monstersToBanish,monstersToBanish,aux.ChkfMMZ(1),1,tp,HINTMSG_REMOVE,nil,nil,true)
		if #g>0 then
			g:KeepAlive()
			e:SetLabelObject(g)
			return true
		end
		return false
	end
end
function InfernoidInt.summonOperation(e,tp,eg,ep,ev,re,r,rp,c)
	local g=e:GetLabelObject()
	if not g then return end
	Duel.Remove(g,POS_FACEUP,REASON_COST)
	g:DeleteGroup()
end
function Infernoid.RegisterSummonProcedure(c,monstersToBanish)
	--special summon condition
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_SPSUMMON_CONDITION)
	e1:SetValue(aux.FALSE)
	c:RegisterEffect(e1)
	--special summon
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_SPSUMMON_PROC)
	e2:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e2:SetRange(monstersToBanish>1 and (LOCATION_HAND|LOCATION_GRAVE) or LOCATION_HAND)
	e2:SetCondition(InfernoidInt.summonCondition(monstersToBanish))
	e2:SetTarget(InfernoidInt.summonTarget(monstersToBanish))
	e2:SetOperation(InfernoidInt.summonOperation)
	c:RegisterEffect(e2)
end

DragonRuler={}
do
	local function discard_with_other_cost(filter)
		return function(e,tp,eg,ep,ev,re,r,rp,chk)
			local c=e:GetHandler()
			if chk==0 then return Duel.IsExistingMatchingCard(filter,tp,LOCATION_HAND,0,1,c) end
			Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DISCARD)
			local g=Duel.SelectMatchingCard(tp,filter,tp,LOCATION_HAND,0,1,1,c)
			Duel.SendtoGrave(g+c,REASON_COST|REASON_DISCARD)
			return false
		end
	end
	--For Level 7 monsters (can only discard to GY, and does not allow Dragons)
	function DragonRuler.SelfDiscardToGraveCost(attr)
		local function other_discard_to_grave_filter(c)
			return c:IsAttribute(attr) and c:IsDiscardable() and c:IsAbleToGraveAsCost()
		end
		return Cost.AND(discard_with_other_cost(other_discard_to_grave_filter),Cost.SelfDiscardToGrave)
	end
	--For lower Level monsters (not limited to discarding to GY, and allows Dragons)
	function DragonRuler.SelfDiscardCost(attr)
		local function other_discard_filter(c)
			return (c:IsAttribute(attr) or c:IsRace(RACE_DRAGON)) and c:IsDiscardable()
		end
		return Cost.AND(discard_with_other_cost(other_discard_filter),Cost.SelfDiscard)
	end
end
`,ke=`Chain={}

local CARD_PROPERTIES = {
	"Code",
	"Controler",
	"Location",
	"Sequence",
	"Position",
	"Type",
	"Level",
	"Rank",
	"Scale",
	"Link",
	"Attribute",
	"Race",
	"Attack",
	"Defense",
	"SummonLocation",
	"SummonType",
	"SetCard"
}

local function get_all_current_properties(c)
	local t={}
	for _,prop in ipairs(CARD_PROPERTIES) do
		local fn=Card["Get"..prop]
		if prop=="Code" or prop=="SetCard" then
			t[prop]={fn(c)}
		else
			t[prop]=fn(c)
		end
	end
	return t
end

--[[
	A mechanism for saving any amount of custom values that are strictly associated to a specific Chain Link.
--]]

local data_table={}

local function register_data_reset_effect()
	-- clear data table at the end of chain resolution
	local data_reset=Effect.GlobalEffect()
	data_reset:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	data_reset:SetCode(EVENT_CHAIN_END)
	data_reset:SetCountLimit(1)
	data_reset:SetOperation(function() data_table={} end)
	Duel.RegisterEffect(data_reset,0)
end

local shared_data_key={} -- dummy table to be used as a unique key

function Chain.Data(ch,key)
	local current_link=Chain.GetCurrentLink()
	if current_link==0 then
		return error("Attempted to access Chain Data table while there is currently no Chain",2)
	elseif ch and ch>current_link then
		return error("Attempted to access Chain Link higher than current Chain",2)
	end

	if not ch or ch==0 then ch=current_link end

	local cid=Chain.GetID(ch)
	local chain_link_data=data_table[cid] or {}
	data_table[cid]=chain_link_data

	-- if no key is supplied, use the default key to access shared data table
	key=key or shared_data_key

	chain_link_data[key]=chain_link_data[key] or {}
	return chain_link_data[key]
end

function Effect.GetChainData(e,ch)
	return Chain.Data(ch,e)
end

--[[
	Duel.GetChainInfo split into individual functions.
--]]

local function chaininfo_fn(info)
	return function(ch)
		return Duel.GetChainInfo(ch or 0,info)
	end
end

Chain.GetTargetCards   = chaininfo_fn(CHAININFO_TARGET_CARDS)
Chain.GetTargetPlayer  = chaininfo_fn(CHAININFO_TARGET_PLAYER)
Chain.GetTargetParam   = chaininfo_fn(CHAININFO_TARGET_PARAM)
Chain.GetDisableReason = chaininfo_fn(CHAININFO_DISABLE_REASON)
Chain.GetDisablePlayer = chaininfo_fn(CHAININFO_DISABLE_PLAYER)
Chain.GetID            = chaininfo_fn(CHAININFO_CHAIN_ID)

Chain.GetTriggeringEffect           = chaininfo_fn(CHAININFO_TRIGGERING_EFFECT)
Chain.GetTriggeringPlayer           = chaininfo_fn(CHAININFO_TRIGGERING_PLAYER)
Chain.GetTriggeringControler        = chaininfo_fn(CHAININFO_TRIGGERING_CONTROLER)
Chain.GetTriggeringLocation         = chaininfo_fn(CHAININFO_TRIGGERING_LOCATION)
Chain.GetTriggeringLocationSymbolic = chaininfo_fn(CHAININFO_TRIGGERING_LOCATION_SYMBOLIC)
Chain.GetTriggeringSequence         = chaininfo_fn(CHAININFO_TRIGGERING_SEQUENCE)
Chain.GetTriggeringSequenceSymbolic = chaininfo_fn(CHAININFO_TRIGGERING_SEQUENCE_SYMBOLIC)
Chain.GetTriggeringPosition         = chaininfo_fn(CHAININFO_TRIGGERING_POSITION)
Chain.GetTriggeringType             = chaininfo_fn(CHAININFO_TRIGGERING_TYPE)
Chain.GetTriggeringLevel            = chaininfo_fn(CHAININFO_TRIGGERING_LEVEL)
Chain.GetTriggeringRank             = chaininfo_fn(CHAININFO_TRIGGERING_RANK)
Chain.GetTriggeringScale            = chaininfo_fn(CHAININFO_TRIGGERING_LSCALE) --assume Left and Right Scales are the same
Chain.GetTriggeringLink             = chaininfo_fn(CHAININFO_TRIGGERING_LINK)
Chain.GetTriggeringAttribute        = chaininfo_fn(CHAININFO_TRIGGERING_ATTRIBUTE)
Chain.GetTriggeringRace             = chaininfo_fn(CHAININFO_TRIGGERING_RACE)
Chain.GetTriggeringATK              = chaininfo_fn(CHAININFO_TRIGGERING_ATTACK)
Chain.GetTriggeringDEF              = chaininfo_fn(CHAININFO_TRIGGERING_DEFENSE)
Chain.GetTriggeringStatus           = chaininfo_fn(CHAININFO_TRIGGERING_STATUS)
Chain.GetTriggeringSummonLocation   = chaininfo_fn(CHAININFO_TRIGGERING_SUMMON_LOCATION)
Chain.GetTriggeringSummonType       = chaininfo_fn(CHAININFO_TRIGGERING_SUMMON_TYPE)
Chain.GetTriggeringSetcode          = chaininfo_fn(CHAININFO_TRIGGERING_SETCODES)

Chain.IsTriggeringCardProperlySummoned = chaininfo_fn(CHAININFO_TRIGGERING_SUMMON_PROC_COMPLETE)

function Chain.GetTriggeringCode(ch)
	return Duel.GetChainInfo(ch or 0,CHAININFO_TRIGGERING_CODE,CHAININFO_TRIGGERING_CODE2)
end

function Chain.GetTriggeringSetcode(ch)
	local trig_setcodes=Duel.GetChainInfo(ch or 0,CHAININFO_TRIGGERING_SETCODES)
	if trig_setcodes==nil then return nil end
	return table.unpack(trig_setcodes)
end

local function get_all_triggering_properties(ch)
	local t={}
	for _,prop in ipairs(CARD_PROPERTIES) do
		local fn=Chain["GetTriggering"..prop]
		if prop=="Code" or prop=="SetCard" then
			t[prop]={fn(ch)}
		else
			t[prop]=fn(ch)
		end
	end
	return t
end

--[[
	Boolean check versions for the above ChainInfo functions.
--]]

local function return_equals(fn)
	return function(ch,val)
		local res=fn(ch)
		if res==nil then return nil end
		return res==val
	end
end

local function return_has_common_bits(fn)
	return function(ch,val)
		local res=fn(ch)
		if res==nil then return nil end
		return (res&val)>0
	end
end

local function return_equals_any(fn)
	return function(ch,...)
		local res=fn(ch)
		if res==nil then return nil end
		for _,val in ipairs({...}) do
			if res==val then return true end
		end
		return false
	end
end

Chain.IsDisablePlayer            = return_equals          (Chain.GetDisablePlayer)
Chain.IsTriggeringEffect         = return_equals          (Chain.GetTriggeringEffect)
Chain.IsTriggeringPlayer         = return_equals          (Chain.GetTriggeringPlayer)
Chain.IsTriggeringControler      = return_equals          (Chain.GetTriggeringControler)
Chain.IsTriggeringSequence       = return_equals_any      (Chain.GetTriggeringSequence)
Chain.IsTriggeringPosition       = return_has_common_bits (Chain.GetTriggeringPosition)
Chain.IsTriggeringType           = return_has_common_bits (Chain.GetTriggeringType)
Chain.IsTriggeringLevel          = return_equals_any      (Chain.GetTriggeringLevel)
Chain.IsTriggeringRank           = return_equals_any      (Chain.GetTriggeringRank)
Chain.IsTriggeringScale          = return_equals_any      (Chain.GetTriggeringScale)
Chain.IsTriggeringLink           = return_equals_any      (Chain.GetTriggeringLink)
Chain.IsTriggeringAttribute      = return_has_common_bits (Chain.GetTriggeringAttribute)
Chain.IsTriggeringRace           = return_has_common_bits (Chain.GetTriggeringRace)
Chain.IsTriggeringATK            = return_equals_any      (Chain.GetTriggeringATK)
Chain.IsTriggeringDEF            = return_equals_any      (Chain.GetTriggeringDEF)
Chain.IsTriggeringStatus         = return_has_common_bits (Chain.GetTriggeringStatus)
Chain.IsTriggeringSummonLocation = return_has_common_bits (Chain.GetTriggeringSummonLocation)
Chain.IsTriggeringSummonType     = return_has_common_bits (Chain.GetTriggeringSummonType)

local function code_check(codes,...)
	if codes==nil then return nil end
	for _,code in ipairs({...}) do
		if code==codes[1] or code==codes[2] then return true end
	end
	return false
end

function Chain.IsTriggeringCode(ch,...)
	local trig_code_1,trig_code_2=Chain.GetTriggeringCode(ch)
	if trig_code_1==nil then return nil end
	return code_check({trig_code_1,trig_code_2},...)
end

--integrates symbolic locations to be consistent with Card.IsLocation
Chain.IsTriggeringLocation = aux.OR(
	return_has_common_bits(Chain.GetTriggeringLocation),
	return_has_common_bits(Chain.GetTriggeringLocationSymbolic)
)

local function setcode_check(setcodes_to_match,setcodes)
	if setcodes_to_match==nil then return nil end
	if type(setcodes)=="number" then setcodes={setcodes} end
	for _,sa in ipairs(setcodes_to_match) do
		for _,sb in ipairs(setcodes) do
			if (sa&0xfff)==(sb&0xfff) and (sa&sb)==sb then return true end
		end
	end
	return false
end

function Chain.IsTriggeringSetcode(ch,setcodes)
	--should not use Chain.GetTriggeringSetcode here because it unpacks the table (to be consistent with Card.GetSetCard),
	--making it impossible to tell if there is no triggering property, or the card just happened to not have setcodes
	local trig_setcodes=Duel.GetChainInfo(ch or 0,CHAININFO_TRIGGERING_SETCODES)
	if trig_setcodes==nil then return nil end
	return setcode_check(trig_setcodes,setcodes)
end

function Chain.IsTriggeringRaceExcept(ch,race)
	return Chain.IsTriggeringRace(ch,RACE_ALL&~race)
end

function Chain.IsTriggeringAttributeExcept(ch,attr)
	return Chain.IsTriggeringAttribute(ch,ATTRIBUTE_ALL&~attr)
end

function Chain.IsTriggeringCompositeType(ch,typ)
	local trig_typ=Chain.GetTriggeringType(ch)
	if trig_typ==nil then return nil end
	return (trig_typ&typ)==typ
end

Chain.IsTriggeringExactType = return_equals(Chain.GetTriggeringType)

Chain.GetTriggeringAttack           = Chain.GetTriggeringATK
Chain.GetTriggeringDefense          = Chain.GetTriggeringDEF
Chain.GetTriggeringSetCard          = Chain.GetTriggeringSetcode
Chain.IsTriggeringAttack            = Chain.IsTriggeringATK
Chain.IsTriggeringDefense           = Chain.IsTriggeringDEF
Chain.IsTriggeringSetCard           = Chain.IsTriggeringSetcode

--[[
	Storing card properties at the start of effect resolution.
--]]

local function register_resolving_props_effect()
	-- store the resolving card's properties
	local store_resolving_props=Effect.GlobalEffect()
	store_resolving_props:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	store_resolving_props:SetCode(EVENT_CHAIN_SOLVING)
	store_resolving_props:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
		local rc=re:GetHandler()
		if rc:IsRelateToEffect(re) then
			Chain.Data().resolving_properties=get_all_current_properties(rc)
		end
	end)
	Duel.RegisterEffect(store_resolving_props,0)
end

local function get_all_resolving_properties(ch)
	return Chain.Data(ch).resolving_properties
end

local resolving_fns={}

for _,prop in ipairs(CARD_PROPERTIES) do
	resolving_fns["Get"..prop] = function(ch)
		local res_props=Chain.Data(ch).resolving_properties
		if not res_props then return end
		if prop=="Code" or prop=="SetCard" then
			return table.unpack(res_props[prop])
		end
		return res_props[prop]
	end
end

resolving_fns.IsControler      = return_equals          (resolving_fns.GetControler)
resolving_fns.IsSequence       = return_equals_any      (resolving_fns.GetSequence)
resolving_fns.IsPosition       = return_has_common_bits (resolving_fns.GetPosition)
resolving_fns.IsType           = return_has_common_bits (resolving_fns.GetType)
resolving_fns.IsLevel          = return_equals_any      (resolving_fns.GetLevel)
resolving_fns.IsRank           = return_equals_any      (resolving_fns.GetRank)
resolving_fns.IsScale          = return_equals_any      (resolving_fns.GetScale)
resolving_fns.IsLink           = return_equals_any      (resolving_fns.GetLink)
resolving_fns.IsAttribute      = return_has_common_bits (resolving_fns.GetAttribute)
resolving_fns.IsRace           = return_has_common_bits (resolving_fns.GetRace)
resolving_fns.IsAttack         = return_equals_any      (resolving_fns.GetAttack)
resolving_fns.IsDefense        = return_equals_any      (resolving_fns.GetDefense)
resolving_fns.IsStatus         = return_has_common_bits (resolving_fns.GetStatus)
resolving_fns.IsSummonLocation = return_has_common_bits (resolving_fns.GetSummonLocation)
resolving_fns.IsSummonType     = return_has_common_bits (resolving_fns.GetSummonType)

function resolving_fns.IsCode(ch,...)
	local res_props=Chain.Data(ch).resolving_properties
	if res_props==nil then return nil end
	return code_check(res_props.Code,...)
end

function resolving_fns.IsSetCard(ch,setcodes)
	local res_props=Chain.Data(ch).resolving_properties
	if res_props==nil then return nil end
	return setcode_check(res_props.SetCard,setcodes)
end

--[[
	Table and functions for storing/checking the properties of a card at the time it registers an effect.
	Needs to be defined here to make them visible to the functions that need them.
	(The actual tracking logic is implemented further below, since it relies on a function that is defined later)
--]]

local registering_properties={}

local function get_all_registering_properties(e)
	return registering_properties[tostring(e)]
end

local registering_fns={}

for _,prop in ipairs(CARD_PROPERTIES) do
	registering_fns["Get"..prop] = function(e)
		local reg_props=registering_properties[tostring(e)]
		if prop=="Code" or prop=="SetCard" then
			return table.unpack(reg_props[prop])
		end
		return reg_props[prop]
	end
end

registering_fns.IsControler      = return_equals          (registering_fns.GetControler)
registering_fns.IsSequence       = return_equals_any      (registering_fns.GetSequence)
registering_fns.IsPosition       = return_has_common_bits (registering_fns.GetPosition)
registering_fns.IsType           = return_has_common_bits (registering_fns.GetType)
registering_fns.IsLevel          = return_equals_any      (registering_fns.GetLevel)
registering_fns.IsRank           = return_equals_any      (registering_fns.GetRank)
registering_fns.IsScale          = return_equals_any      (registering_fns.GetScale)
registering_fns.IsLink           = return_equals_any      (registering_fns.GetLink)
registering_fns.IsAttribute      = return_has_common_bits (registering_fns.GetAttribute)
registering_fns.IsRace           = return_has_common_bits (registering_fns.GetRace)
registering_fns.IsAttack         = return_equals_any      (registering_fns.GetAttack)
registering_fns.IsDefense        = return_equals_any      (registering_fns.GetDefense)
registering_fns.IsStatus         = return_has_common_bits (registering_fns.GetStatus)
registering_fns.IsSummonLocation = return_has_common_bits (registering_fns.GetSummonLocation)
registering_fns.IsSummonType     = return_has_common_bits (registering_fns.GetSummonType)

function registering_fns.IsCode(e,...)
	local reg_props=registering_properties[tostring(e)]
	if reg_props==nil then return nil end
	return code_check(reg_props.Code,...)
end

function registering_fns.IsSetCard(e,setcodes)
	local reg_props=registering_properties[tostring(e)]
	if reg_props==nil then return nil end
	return setcode_check(reg_props.SetCard,setcodes)
end

--[[
	Dynamic chain properties:
		* Current properties if the card is still the same copy and face-up.
		* Resolving properties if the card was still the same copy at the start of resolution but no longer is.
		* Triggering properties if the card was no longer the same copy at the start of resolution.
		* Registering Properties if the effect is a Duel effect.
--]]

local function chain_prop(mode)
	return function(prop)
		local triggering_fn = Chain[mode.."Triggering"..prop] or get_all_triggering_properties
		local resolving_fn = resolving_fns[mode..prop] or get_all_resolving_properties
		local registering_fn = registering_fns[mode..prop] or get_all_registering_properties
		return function(ch,...)
			if Chain.GetCurrentLink()==0 then return end
			local eff=Chain.GetTriggeringEffect(ch)

			if eff:IsHasProperty(EFFECT_FLAG_FIELD_ONLY) then
				return registering_fn(eff,...)
			end

			local ec=eff:GetHandler()
			if ec:IsRelateToEffect(eff) and ec:IsFaceup() then
				--retrieve current_fn as late as possible, since it could be overwritten in other utility files
				local current_fn = Card[mode..prop] or get_all_current_properties
				return current_fn(ec,...)
			end

			local res=resolving_fn(ch,...)
			if res~=nil then return res end
			return triggering_fn(ch,...)
		end
	end
end

local get_chain_prop = chain_prop("Get")
local get_all_chain_properties = get_chain_prop("")

Chain.GetCode           = get_chain_prop("Code")
Chain.GetControler      = get_chain_prop("Controler")
Chain.GetLocation       = get_chain_prop("Location")
Chain.GetSequence       = get_chain_prop("Sequence")
Chain.GetPosition       = get_chain_prop("Position")
Chain.GetType           = get_chain_prop("Type")
Chain.GetLevel          = get_chain_prop("Level")
Chain.GetRank           = get_chain_prop("Rank")
Chain.GetScale          = get_chain_prop("Scale")
Chain.GetLink           = get_chain_prop("Link")
Chain.GetAttribute      = get_chain_prop("Attribute")
Chain.GetRace           = get_chain_prop("Race")
Chain.GetATK            = get_chain_prop("Attack")
Chain.GetDEF            = get_chain_prop("Defense")
Chain.GetSummonLocation = get_chain_prop("SummonLocation")
Chain.GetSummonType     = get_chain_prop("SummonType")
Chain.GetSetcode        = get_chain_prop("SetCard")

local is_chain_prop = chain_prop("Is")

Chain.IsCode           = is_chain_prop("Code")
Chain.IsControler      = is_chain_prop("Controler")
Chain.IsLocation       = is_chain_prop("Location")
Chain.IsSequence       = is_chain_prop("Sequence")
Chain.IsPosition       = is_chain_prop("Position")
Chain.IsType           = is_chain_prop("Type")
Chain.IsLevel          = is_chain_prop("Level")
Chain.IsRank           = is_chain_prop("Rank")
Chain.IsScale          = is_chain_prop("Scale")
Chain.IsLink           = is_chain_prop("Link")
Chain.IsAttribute      = is_chain_prop("Attribute")
Chain.IsRace           = is_chain_prop("Race")
Chain.IsATK            = is_chain_prop("Attack")
Chain.IsDEF            = is_chain_prop("Defense")
Chain.IsSummonLocation = is_chain_prop("SummonLocation")
Chain.IsSummonType     = is_chain_prop("SummonType")
Chain.IsSetcode        = is_chain_prop("SetCard")

function Chain.IsRaceExcept(ch,race)
	return Chain.IsRace(ch,RACE_ALL&~race)
end

function Chain.IsAttributeExcept(ch,attr)
	return Chain.IsAttribute(ch,ATTRIBUTE_ALL&~attr)
end

function Chain.IsCompositeType(ch,typ)
	local ch_typ=Chain.GetType(ch)
	if ch_typ==nil then return nil end
	return (ch_typ&typ)==typ
end

Chain.IsExactType = return_equals(Chain.GetType)

Chain.GetAttack           = Chain.GetATK
Chain.GetDefense          = Chain.GetDEF
Chain.GetSetCard          = Chain.GetSetcode
Chain.IsAttack            = Chain.IsATK
Chain.IsDefense           = Chain.IsDEF
Chain.IsSetCard           = Chain.IsSetcode

--[[
	Dynamic effect properties:
		* Registering properties if it's a Duel effect.
		* Dynamic Chain properties as defined above if it's an activated effect that is currently triggering/resolving.
		* Current properties if it's a non-activated effect.
		* Can later add implementation for continuous effects that apply at specific timings
			(needs tracking card properties when the effect starts applying)
--]]

local function effect_card_prop(mode)
	return function(prop)
		local registering_fn = registering_fns[mode..prop] or get_all_registering_properties
		local chain_fn = Chain[mode..prop] or get_all_chain_properties
		return function(e,...)
			if e:IsHasProperty(EFFECT_FLAG_FIELD_ONLY) then
				if e:IsGlobalEffect() then
					return (mode=="Is") and false or nil
				end
				return registering_fn(e,...)
			end
			--retrieve current_fn as late as possible, since it could be overwritten in other utility files
			local current_fn = Card[mode..prop] or get_all_current_properties
			if not e:IsActivated() then
				return current_fn(e:GetOwner(),...)
			end
			if Chain.IsTriggeringEffect(0,e) then
				return chain_fn(0,...)
			end
			--default to current properties
			return current_fn(e:GetOwner(),...)
		end
	end
end

local effect_get_card_prop = effect_card_prop("Get")
local effect_get_all_card_props = effect_get_card_prop("")

Effect.GetCardCode           = effect_get_card_prop("Code")
Effect.GetCardControler      = effect_get_card_prop("Controler")
Effect.GetCardLocation       = effect_get_card_prop("Location")
Effect.GetCardSequence       = effect_get_card_prop("Sequence")
Effect.GetCardPosition       = effect_get_card_prop("Position")
Effect.GetCardType           = effect_get_card_prop("Type")
Effect.GetCardLevel          = effect_get_card_prop("Level")
Effect.GetCardRank           = effect_get_card_prop("Rank")
Effect.GetCardScale          = effect_get_card_prop("Scale")
Effect.GetCardLink           = effect_get_card_prop("Link")
Effect.GetCardAttribute      = effect_get_card_prop("Attribute")
Effect.GetCardRace           = effect_get_card_prop("Race")
Effect.GetCardATK            = effect_get_card_prop("Attack")
Effect.GetCardDEF            = effect_get_card_prop("Defense")
Effect.GetCardSummonLocation = effect_get_card_prop("SummonLocation")
Effect.GetCardSummonType     = effect_get_card_prop("SummonType")
Effect.GetCardSetcode        = effect_get_card_prop("SetCard")

local effect_is_card_prop = effect_card_prop("Is")

Effect.IsCardCode           = effect_is_card_prop("Code")
Effect.IsCardControler      = effect_is_card_prop("Controler")
Effect.IsCardLocation       = effect_is_card_prop("Location")
Effect.IsCardSequence       = effect_is_card_prop("Sequence")
Effect.IsCardPosition       = effect_is_card_prop("Position")
Effect.IsCardType           = effect_is_card_prop("Type")
Effect.IsCardLevel          = effect_is_card_prop("Level")
Effect.IsCardRank           = effect_is_card_prop("Rank")
Effect.IsCardScale          = effect_is_card_prop("Scale")
Effect.IsCardLink           = effect_is_card_prop("Link")
Effect.IsCardAttribute      = effect_is_card_prop("Attribute")
Effect.IsCardRace           = effect_is_card_prop("Race")
Effect.IsCardATK            = effect_is_card_prop("Attack")
Effect.IsCardDEF            = effect_is_card_prop("Defense")
Effect.IsCardSummonLocation = effect_is_card_prop("SummonLocation")
Effect.IsCardSummonType     = effect_is_card_prop("SummonType")
Effect.IsCardSetcode        = effect_is_card_prop("SetCard")

function Effect.IsCardRaceExcept(e,race)
	return e:IsCardRace(RACE_ALL&~race)
end

function Effect.IsCardAttributeExcept(e,attr)
	return e:IsCardAttribute(ATTRIBUTE_ALL&~attr)
end

function Effect.IsCardCompositeType(e,typ)
	return (e:GetCardType()&typ)==typ
end

function Effect.IsCardExactType(e,typ)
	return e:GetCardType()==typ
end

Effect.GetCardAttack  = Effect.GetCardATK
Effect.GetCardDefense = Effect.GetCardDEF
Effect.GetCardSetCard = Effect.GetCardSetcode
Effect.IsCardAttack   = Effect.IsCardATK
Effect.IsCardDefense  = Effect.IsCardDEF
Effect.IsCardSetCard  = Effect.IsCardSetcode

--[[
	Tracking implementation for storing properties of a card at the time it registers an effect.
	Needs to be defined here to since it needs \`effect_get_all_card_props\` to be defined first.
--]]

do
	local oldfunc=Duel.RegisterEffect
	function Duel.RegisterEffect(e,player,...)
		local registering_effect=Duel.GetReasonEffect()
		if registering_effect and not e:IsGlobalEffect() then
			registering_properties[tostring(e)]=effect_get_all_card_props(registering_effect)
		end
		oldfunc(e,player,...)
	  end
end


--[[
	Aliases for existing chain-related functions.
	These should eventually become the main names.
--]]

Chain.ChangeOperation	 = Duel.ChangeChainOperation
Chain.CanTarget			 = Duel.CheckChainTarget
Chain.HasUniqueCardNames = Duel.CheckChainUniqueness
Chain.GetCurrentLink	 = Duel.GetCurrentChain
Chain.IsDisablable		 = Duel.IsChainDisablable
Chain.IsNegatable		 = Duel.IsChainNegatable
Chain.IsResolving		 = Duel.IsChainSolving
Chain.SetLimit			 = Duel.SetChainLimit
Chain.SetLimitTillEnd	 = Duel.SetChainLimitTillChainEnd

--[[
	Prevent Debug.ReloadFieldBegin from resetting registered global effects.
--]]

do
	local old=Debug.ReloadFieldBegin
	function Debug.ReloadFieldBegin(...)
		old(...)
		register_data_reset_effect()
		register_resolving_props_effect()
	end
end
`,be=`--Locations
LOCATION_DECK    = 0x1
LOCATION_HAND    = 0x2
LOCATION_MZONE   = 0x4
LOCATION_SZONE   = 0x8
LOCATION_GRAVE   = 0x10
LOCATION_REMOVED = 0x20
LOCATION_EXTRA   = 0x40
LOCATION_OVERLAY = 0x80
LOCATION_ONFIELD = LOCATION_MZONE|LOCATION_SZONE
LOCATION_PUBLIC  = LOCATION_ONFIELD|LOCATION_GRAVE|LOCATION_REMOVED
LOCATION_ALL     = 0x3ff
--Symbolic locations
--Usable for functions expecting a location and also in SetRange (not for trigger effects)
LOCATION_FZONE  = 0x100
LOCATION_PZONE  = 0x200
LOCATION_STZONE = 0x400
LOCATION_MMZONE = 0x800
LOCATION_EMZONE = 0x1000
--Locations used for redirecting
LOCATION_DECKBOT = 0x10001
LOCATION_DECKSHF = 0x20001
--Constants used to filter monster zones
ZONE_CENTER_MMZ = 0x4
ZONES_MMZ       = 0x1f
ZONES_EMZ       = 0x60
--Sequences used for SendtoDeck
SEQ_DECKTOP     = 0
SEQ_DECKBOTTOM  = 1
SEQ_DECKSHUFFLE = 2
--Values for coin results
COIN_HEADS = 1
COIN_TAILS = 0
--Positions
POS_FACEUP_ATTACK    = 0x1
POS_FACEDOWN_ATTACK  = 0x2
POS_FACEUP_DEFENSE   = 0x4
POS_FACEDOWN_DEFENSE = 0x8
POS_FACEUP           = 0x5
POS_FACEDOWN         = 0xa
POS_ATTACK           = 0x3
POS_DEFENSE          = 0xc
NO_FLIP_EFFECT       = 0x10000
--Types of cards
TYPE_MONSTER     = 0x1
TYPE_SPELL       = 0x2
TYPE_TRAP        = 0x4
TYPE_NORMAL      = 0x10
TYPE_EFFECT      = 0x20
TYPE_FUSION      = 0x40
TYPE_RITUAL      = 0x80
TYPE_TRAPMONSTER = 0x100
TYPE_SPIRIT      = 0x200
TYPE_UNION       = 0x400
TYPE_GEMINI      = 0x800
TYPE_TUNER       = 0x1000
TYPE_SYNCHRO     = 0x2000
TYPE_TOKEN       = 0x4000
TYPE_MAXIMUM     = 0x8000
TYPE_QUICKPLAY   = 0x10000
TYPE_CONTINUOUS  = 0x20000
TYPE_EQUIP       = 0x40000
TYPE_FIELD       = 0x80000
TYPE_COUNTER     = 0x100000
TYPE_FLIP        = 0x200000
TYPE_TOON        = 0x400000
TYPE_XYZ         = 0x800000
TYPE_PENDULUM    = 0x1000000
TYPE_SPSUMMON    = 0x2000000
TYPE_LINK        = 0x4000000
TYPE_SKILL       = 0x8000000
TYPE_ACTION      = 0x10000000
TYPE_PLUS        = 0x20000000
TYPE_MINUS       = 0x40000000
TYPE_ARMOR       = 0x80000000
TYPES_TOKEN      = TYPE_MONSTER|TYPE_NORMAL|TYPE_TOKEN
TYPE_EXTRA       = TYPE_FUSION|TYPE_SYNCHRO|TYPE_XYZ|TYPE_LINK
TYPE_PLUSMINUS   = TYPE_PLUS|TYPE_MINUS
--Attributes of monsters
ATTRIBUTE_EARTH  = 0x1
ATTRIBUTE_WATER  = 0x2
ATTRIBUTE_FIRE   = 0x4
ATTRIBUTE_WIND   = 0x8
ATTRIBUTE_LIGHT  = 0x10
ATTRIBUTE_DARK   = 0x20
ATTRIBUTE_DIVINE = 0x40
ATTRIBUTE_ALL    = ATTRIBUTE_EARTH|ATTRIBUTE_WATER|ATTRIBUTE_FIRE|ATTRIBUTE_WIND|ATTRIBUTE_LIGHT|ATTRIBUTE_DARK|ATTRIBUTE_DIVINE
--Races, officially called Types
RACE_ALL              = 0x3ffffff --Official races, from RACE_WARRIOR to RACE_ILLUSION
RACE_WARRIOR          = 0x1
RACE_SPELLCASTER      = 0x2
RACE_FAIRY            = 0x4
RACE_FIEND            = 0x8
RACE_ZOMBIE           = 0x10
RACE_MACHINE          = 0x20
RACE_AQUA             = 0x40
RACE_PYRO             = 0x80
RACE_ROCK             = 0x100
RACE_WINGEDBEAST      = 0x200
RACE_PLANT            = 0x400
RACE_INSECT           = 0x800
RACE_THUNDER          = 0x1000
RACE_DRAGON           = 0x2000
RACE_BEAST            = 0x4000
RACE_BEASTWARRIOR     = 0x8000
RACE_DINOSAUR         = 0x10000
RACE_FISH             = 0x20000
RACE_SEASERPENT       = 0x40000
RACE_REPTILE          = 0x80000
RACE_PSYCHIC          = 0x100000
RACE_DIVINE           = 0x200000
RACE_CREATORGOD       = 0x400000
RACE_WYRM             = 0x800000
RACE_CYBERSE          = 0x1000000
RACE_ILLUSION         = 0x2000000
RACE_CYBORG           = 0x4000000
RACE_MAGICALKNIGHT    = 0x8000000
RACE_HIGHDRAGON       = 0x10000000
RACE_OMEGAPSYCHIC     = 0x20000000
RACE_CELESTIALWARRIOR = 0x40000000
RACE_GALAXY           = 0x80000000
RACE_YOKAI            = 0x4000000000000000
RACES_BEAST_BWARRIOR_WINGB = RACE_BEAST|RACE_BEASTWARRIOR|RACE_WINGEDBEAST
--Reasons
REASON_DESTROY     = 0x1
REASON_RELEASE     = 0x2
REASON_TEMPORARY   = 0x4
REASON_MATERIAL    = 0x8
REASON_SUMMON      = 0x10
REASON_BATTLE      = 0x20
REASON_EFFECT      = 0x40
REASON_COST        = 0x80
REASON_ADJUST      = 0x100
REASON_LOST_TARGET = 0x200
REASON_RULE        = 0x400
REASON_SPSUMMON    = 0x800
REASON_DISSUMMON   = 0x1000
REASON_FLIP        = 0x2000
REASON_DISCARD     = 0x4000
REASON_RDAMAGE     = 0x8000
REASON_RRECOVER    = 0x10000
REASON_RETURN      = 0x20000
REASON_FUSION      = 0x40000
REASON_SYNCHRO     = 0x80000
REASON_RITUAL      = 0x100000
REASON_XYZ         = 0x200000
REASON_REPLACE     = 0x1000000
REASON_DRAW        = 0x2000000
REASON_REDIRECT    = 0x4000000
REASON_EXCAVATE    = 0x8000000 --Not defined by the core
REASON_LINK        = 0x10000000
REASON_REVEAL      = REASON_EXCAVATE
--Location Reason
LOCATION_REASON_TOFIELD  = 0x1 --Duel.GetLocationCount()
LOCATION_REASON_CONTROL  = 0x2 --Card.IsControlerCanBeChanged()
LOCATION_REASON_COUNT    = 0x4 --Duel.GetLocationCount() for disablefield check
LOCATION_REASON_RETURN   = 0x8
LOCATION_REASON_SUMMON   = 0x10
LOCATION_REASON_SPSUMMON = 0x11
LOCATION_REASON_SET      = 0x12
--Summon Types
SUMMON_TYPE_NORMAL   = 0x10000000
SUMMON_TYPE_TRIBUTE  = 0x11000000
SUMMON_TYPE_GEMINI   = 0x12000000
SUMMON_TYPE_FLIP     = 0x20000000
SUMMON_TYPE_SPECIAL  = 0x40000000
SUMMON_TYPE_FUSION   = 0x43000000
SUMMON_TYPE_RITUAL   = 0x45000000
SUMMON_TYPE_SYNCHRO  = 0x46000000
SUMMON_TYPE_XYZ      = 0x49000000
SUMMON_TYPE_PENDULUM = 0x4a000000
SUMMON_TYPE_LINK     = 0x4c000000
SUMMON_TYPE_MAXIMUM  = 0x4e000000
--Status
STATUS_DISABLED          = 0x1
STATUS_TO_ENABLE         = 0x2
STATUS_TO_DISABLE        = 0x4
STATUS_PROC_COMPLETE     = 0x8
STATUS_SET_TURN          = 0x10
STATUS_NO_LEVEL          = 0x20
STATUS_BATTLE_RESULT     = 0x40
STATUS_SPSUMMON_STEP     = 0x80
STATUS_FORM_CHANGED      = 0x100
STATUS_SUMMONING         = 0x200
STATUS_EFFECT_ENABLED    = 0x400
STATUS_SUMMON_TURN       = 0x800
STATUS_DESTROY_CONFIRMED = 0x1000
STATUS_LEAVE_CONFIRMED   = 0x2000
STATUS_BATTLE_DESTROYED  = 0x4000
STATUS_COPYING_EFFECT    = 0x8000
STATUS_CHAINING          = 0x10000
STATUS_SUMMON_DISABLED   = 0x20000
STATUS_ACTIVATE_DISABLED = 0x40000
STATUS_EFFECT_REPLACED   = 0x80000
STATUS_FUTURE_FUSION     = 0x100000
STATUS_ATTACK_CANCELED   = 0x200000
STATUS_INITIALIZING      = 0x400000
STATUS_ACTIVATED         = 0x800000 --deprecated
STATUS_JUST_POS          = 0x1000000
STATUS_CONTINUOUS_POS    = 0x2000000
STATUS_FORBIDDEN         = 0x4000000
STATUS_ACT_FROM_HAND     = 0x8000000
STATUS_OPPO_BATTLE       = 0x10000000
STATUS_FLIP_SUMMON_TURN  = 0x20000000
STATUS_SPSUMMON_TURN     = 0x40000000
--Assume
ASSUME_CODE       = 1
ASSUME_TYPE       = 2
ASSUME_LEVEL      = 3
ASSUME_RANK       = 4
ASSUME_ATTRIBUTE  = 5
ASSUME_RACE       = 6
ASSUME_ATTACK     = 7
ASSUME_DEFENSE    = 8
ASSUME_LINK       = 9
ASSUME_LINKMARKER = 10
--Link Markers
LINK_MARKER_BOTTOM_LEFT  = 0x1
LINK_MARKER_BOTTOM       = 0x2
LINK_MARKER_BOTTOM_RIGHT = 0x4
LINK_MARKER_LEFT         = 0x8
LINK_MARKER_RIGHT        = 0x20
LINK_MARKER_TOP_LEFT     = 0x40
LINK_MARKER_TOP          = 0x80
LINK_MARKER_TOP_RIGHT    = 0x100
--Counters
COUNTER_WITHOUT_PERMIT = 0x1000
COUNTER_NEED_ENABLE    = 0x2000
--Phases
PHASE_DRAW         = 0x1
PHASE_STANDBY      = 0x2
PHASE_MAIN1        = 0x4
PHASE_BATTLE_START = 0x8
PHASE_BATTLE_STEP  = 0x10
PHASE_DAMAGE       = 0x20
PHASE_DAMAGE_CAL   = 0x40
PHASE_BATTLE       = 0x80
PHASE_MAIN2        = 0x100
PHASE_END          = 0x200
--Players
PLAYER_NONE    = 2
PLAYER_ALL     = 3
PLAYER_EITHER  = 4 --Not defined by the core
PLAYER_SELFDES = 5
--Chain information
CHAININFO_TRIGGERING_EFFECT               = 1
CHAININFO_TRIGGERING_PLAYER               = 2
CHAININFO_TRIGGERING_CONTROLER            = 3
CHAININFO_TRIGGERING_LOCATION             = 4
CHAININFO_TRIGGERING_LOCATION_SYMBOLIC    = 5
CHAININFO_TRIGGERING_SEQUENCE             = 6
CHAININFO_TRIGGERING_SEQUENCE_SYMBOLIC    = 7
CHAININFO_TARGET_CARDS                    = 8
CHAININFO_TARGET_PLAYER                   = 9
CHAININFO_TARGET_PARAM                    = 10
CHAININFO_DISABLE_REASON                  = 11
CHAININFO_DISABLE_PLAYER                  = 12
CHAININFO_CHAIN_ID                        = 13
CHAININFO_TYPE                            = 14
CHAININFO_EXTTYPE                         = 15
CHAININFO_TRIGGERING_POSITION             = 16
CHAININFO_TRIGGERING_CODE                 = 17
CHAININFO_TRIGGERING_CODE2                = 18
CHAININFO_TRIGGERING_TYPE                 = 19
CHAININFO_TRIGGERING_LEVEL                = 20
CHAININFO_TRIGGERING_RANK                 = 21
CHAININFO_TRIGGERING_ATTRIBUTE            = 22
CHAININFO_TRIGGERING_RACE                 = 23
CHAININFO_TRIGGERING_ATTACK               = 24
CHAININFO_TRIGGERING_DEFENSE              = 25
CHAININFO_TRIGGERING_STATUS               = 26
CHAININFO_TRIGGERING_SUMMON_LOCATION      = 27
CHAININFO_TRIGGERING_SUMMON_TYPE          = 28
CHAININFO_TRIGGERING_SUMMON_PROC_COMPLETE = 29
CHAININFO_TRIGGERING_SETCODES             = 30
CHAININFO_TRIGGERING_LINK                 = 31
CHAININFO_TRIGGERING_LSCALE               = 32
CHAININFO_TRIGGERING_RSCALE               = 33
--Resets
RESET_EVENT       = 0x1000
RESET_CARD        = 0x2000
RESET_CODE        = 0x4000
RESET_COPY        = 0x8000
RESET_DISABLE     = 0x10000
RESET_TURN_SET    = 0x20000
RESET_TOGRAVE     = 0x40000
RESET_REMOVE      = 0x80000
RESET_TEMP_REMOVE = 0x100000
RESET_TOHAND      = 0x200000
RESET_TODECK      = 0x400000
RESET_LEAVE       = 0x800000
RESET_TOFIELD     = 0x1000000
RESET_CONTROL     = 0x2000000
RESET_OVERLAY     = 0x4000000
RESET_MSCHANGE    = 0x8000000
RESET_SELF_TURN   = 0x10000000
RESET_OPPO_TURN   = 0x20000000
RESET_PHASE       = 0x40000000
RESET_CHAIN       = 0x80000000
--Commonly used compost resets
RESETS_STANDARD           = RESET_TOFIELD|RESET_LEAVE|RESET_TODECK|RESET_TOHAND|RESET_TEMP_REMOVE|RESET_REMOVE|RESET_TOGRAVE|RESET_TURN_SET
RESETS_STANDARD_DISABLE   = RESETS_STANDARD|RESET_DISABLE
RESETS_STANDARD_PHASE_END = RESET_EVENT|RESETS_STANDARD|RESET_PHASE|PHASE_END
RESETS_STANDARD_DISABLE_PHASE_END = RESETS_STANDARD_PHASE_END|RESET_DISABLE
RESETS_REDIRECT           = (RESETS_STANDARD|RESET_OVERLAY|RESET_MSCHANGE)&~(RESET_TOFIELD|RESET_LEAVE) --(EFFECT_LEAVE_FIELD_REDIRECT)
RESETS_CANNOT_ACT         = RESETS_STANDARD&~RESET_LEAVE
RESETS_STANDARD_EXC_GRAVE = RESETS_STANDARD&~(RESET_LEAVE|RESET_TOGRAVE)
--Effect types
EFFECT_TYPE_SINGLE     = 0x1
EFFECT_TYPE_FIELD      = 0x2
EFFECT_TYPE_EQUIP      = 0x4
EFFECT_TYPE_ACTIONS    = 0x8
EFFECT_TYPE_ACTIVATE   = 0x10
EFFECT_TYPE_FLIP       = 0x20
EFFECT_TYPE_IGNITION   = 0x40
EFFECT_TYPE_TRIGGER_O  = 0x80
EFFECT_TYPE_QUICK_O    = 0x100
EFFECT_TYPE_TRIGGER_F  = 0x200
EFFECT_TYPE_QUICK_F    = 0x400
EFFECT_TYPE_CONTINUOUS = 0x800
EFFECT_TYPE_XMATERIAL  = 0x1000
EFFECT_TYPE_GRANT      = 0x2000
EFFECT_TYPE_TARGET     = 0x4000
--Effect flags
EFFECT_FLAG_INITIAL             = 0x1
EFFECT_FLAG_FUNC_VALUE          = 0x2
EFFECT_FLAG_COUNT_LIMIT         = 0x4
EFFECT_FLAG_FIELD_ONLY          = 0x8
EFFECT_FLAG_CARD_TARGET         = 0x10
EFFECT_FLAG_IGNORE_RANGE        = 0x20
EFFECT_FLAG_ABSOLUTE_TARGET     = 0x40
EFFECT_FLAG_IGNORE_IMMUNE       = 0x80
EFFECT_FLAG_SET_AVAILABLE       = 0x100
EFFECT_FLAG_CANNOT_NEGATE       = 0x200
EFFECT_FLAG_CANNOT_DISABLE      = 0x400
EFFECT_FLAG_PLAYER_TARGET       = 0x800
EFFECT_FLAG_BOTH_SIDE           = 0x1000
EFFECT_FLAG_COPY_INHERIT        = 0x2000
EFFECT_FLAG_DAMAGE_STEP         = 0x4000
EFFECT_FLAG_DAMAGE_CAL          = 0x8000
EFFECT_FLAG_DELAY               = 0x10000
EFFECT_FLAG_SINGLE_RANGE        = 0x20000
EFFECT_FLAG_UNCOPYABLE          = 0x40000
EFFECT_FLAG_OATH                = 0x80000
EFFECT_FLAG_SPSUM_PARAM         = 0x100000
EFFECT_FLAG_REPEAT              = 0x200000
EFFECT_FLAG_NO_TURN_RESET       = 0x400000
EFFECT_FLAG_EVENT_PLAYER        = 0x800000
EFFECT_FLAG_OWNER_RELATE        = 0x1000000
EFFECT_FLAG_CANNOT_INACTIVATE   = 0x2000000
EFFECT_FLAG_CLIENT_HINT         = 0x4000000
EFFECT_FLAG_CONTINUOUS_TARGET   = 0x8000000
EFFECT_FLAG_LIMIT_ZONE          = 0x10000000
--EFFECT_FLAG_CVAL_CHECK          = 0x40000000 --deprecated
EFFECT_FLAG_IMMEDIATELY_APPLY   = 0x80000000
EFFECT_FLAG2_CONTINUOUS_EQUIP   = 0x0001
EFFECT_FLAG2_COF                = 0x0002
EFFECT_FLAG2_CHECK_SIMULTANEOUS = 0x0004 --the effect shouldn't trigger if the card was sent in the triggering location at the same time of the event that triggered it
EFFECT_FLAG2_FORCE_ACTIVATE_LOCATION = 0x40000000
EFFECT_FLAG2_MAJESTIC_MUST_COPY = 0x80000000
--Effect codes
EFFECT_IMMUNE_EFFECT                = 1
EFFECT_DISABLE                      = 2
EFFECT_CANNOT_DISABLE               = 3
EFFECT_SET_CONTROL                  = 4
EFFECT_CANNOT_CHANGE_CONTROL        = 5
EFFECT_CANNOT_ACTIVATE              = 6
EFFECT_CANNOT_TRIGGER               = 7
EFFECT_DISABLE_EFFECT               = 8
EFFECT_DISABLE_CHAIN                = 9
EFFECT_DISABLE_TRAPMONSTER          = 10
EFFECT_CANNOT_INACTIVATE            = 12
EFFECT_CANNOT_DISEFFECT             = 13
EFFECT_CANNOT_CHANGE_POSITION       = 14
EFFECT_TRAP_ACT_IN_HAND             = 15
EFFECT_TRAP_ACT_IN_SET_TURN         = 16
EFFECT_REMAIN_FIELD                 = 17
EFFECT_MONSTER_SSET                 = 18
EFFECT_QP_ACT_IN_SET_TURN           = 19
EFFECT_CANNOT_SUMMON                = 20
EFFECT_CANNOT_FLIP_SUMMON           = 21
EFFECT_CANNOT_SPECIAL_SUMMON        = 22
EFFECT_CANNOT_MSET                  = 23
EFFECT_CANNOT_SSET                  = 24
EFFECT_CANNOT_DRAW                  = 25
EFFECT_CANNOT_DISABLE_SUMMON        = 26
EFFECT_CANNOT_DISABLE_SPSUMMON      = 27
EFFECT_SET_SUMMON_COUNT_LIMIT       = 28
EFFECT_EXTRA_SUMMON_COUNT           = 29
EFFECT_SPSUMMON_CONDITION           = 30
EFFECT_REVIVE_LIMIT                 = 31
EFFECT_SUMMON_PROC                  = 32
EFFECT_LIMIT_SUMMON_PROC            = 33
EFFECT_SPSUMMON_PROC                = 34
EFFECT_EXTRA_SET_COUNT              = 35
EFFECT_SET_PROC                     = 36
EFFECT_LIMIT_SET_PROC               = 37
EFFECT_LIGHT_OF_INTERVENTION        = 38
EFFECT_CANNOT_DISABLE_FLIP_SUMMON   = 39
EFFECT_INDESTRUCTABLE               = 40
EFFECT_INDESTRUCTABLE_EFFECT        = 41
EFFECT_INDESTRUCTABLE_BATTLE        = 42
EFFECT_UNRELEASABLE_SUM             = 43
EFFECT_UNRELEASABLE_NONSUM          = 44
EFFECT_DESTROY_SUBSTITUTE           = 45
EFFECT_CANNOT_RELEASE               = 46
EFFECT_INDESTRUCTABLE_COUNT         = 47
EFFECT_UNRELEASABLE_EFFECT          = 48
EFFECT_DESTROY_REPLACE              = 50
EFFECT_RELEASE_REPLACE              = 51
EFFECT_SEND_REPLACE                 = 52
EFFECT_CANNOT_DISCARD_HAND          = 55
EFFECT_CANNOT_DISCARD_DECK          = 56
EFFECT_CANNOT_USE_AS_COST           = 57
EFFECT_CANNOT_PLACE_COUNTER         = 58
EFFECT_CANNOT_TO_GRAVE_AS_COST      = 59
EFFECT_LEAVE_FIELD_REDIRECT         = 60
EFFECT_TO_HAND_REDIRECT             = 61
EFFECT_TO_DECK_REDIRECT             = 62
EFFECT_TO_GRAVE_REDIRECT            = 63
EFFECT_REMOVE_REDIRECT              = 64
EFFECT_CANNOT_TO_HAND               = 65
EFFECT_CANNOT_TO_DECK               = 66
EFFECT_CANNOT_REMOVE                = 67
EFFECT_CANNOT_TO_GRAVE              = 68
EFFECT_CANNOT_TURN_SET              = 69
EFFECT_CANNOT_BE_BATTLE_TARGET      = 70
EFFECT_CANNOT_BE_EFFECT_TARGET      = 71
EFFECT_IGNORE_BATTLE_TARGET         = 72
EFFECT_CANNOT_DIRECT_ATTACK         = 73
EFFECT_DIRECT_ATTACK                = 74
EFFECT_GEMINI_STATUS                = 75
EFFECT_EQUIP_LIMIT                  = 76
EFFECT_GEMINI_SUMMONABLE            = 77
EFFECT_UNION_LIMIT                  = 78
EFFECT_REVERSE_DAMAGE               = 80
EFFECT_REVERSE_RECOVER              = 81
EFFECT_CHANGE_DAMAGE                = 82
EFFECT_REFLECT_DAMAGE               = 83
EFFECT_CANNOT_ATTACK                = 85
EFFECT_CANNOT_ATTACK_ANNOUNCE       = 86
EFFECT_CANNOT_CHANGE_POS_E          = 87
EFFECT_ACTIVATE_COST                = 90
EFFECT_SUMMON_COST                  = 91
EFFECT_SPSUMMON_COST                = 92
EFFECT_FLIPSUMMON_COST              = 93
EFFECT_MSET_COST                    = 94
EFFECT_SSET_COST                    = 95
EFFECT_ATTACK_COST                  = 96
EFFECT_UPDATE_ATTACK                = 100
EFFECT_SET_ATTACK                   = 101
EFFECT_SET_ATTACK_FINAL             = 102
EFFECT_SET_BASE_ATTACK              = 103
EFFECT_UPDATE_DEFENSE               = 104
EFFECT_SET_DEFENSE                  = 105
EFFECT_SET_DEFENSE_FINAL            = 106
EFFECT_SET_BASE_DEFENSE             = 107
EFFECT_REVERSE_UPDATE               = 108
EFFECT_SWAP_AD                      = 109
EFFECT_SWAP_BASE_AD                 = 110
EFFECT_SWAP_ATTACK_FINAL            = 111
EFFECT_SWAP_DEFENSE_FINAL           = 112
EFFECT_ADD_CODE                     = 113
EFFECT_CHANGE_CODE                  = 114
EFFECT_ADD_TYPE                     = 115
EFFECT_REMOVE_TYPE                  = 116
EFFECT_CHANGE_TYPE                  = 117
EFFECT_REMOVE_CODE                  = 118
EFFECT_ADD_RACE                     = 120
EFFECT_REMOVE_RACE                  = 121
EFFECT_CHANGE_RACE                  = 122
EFFECT_ADD_ATTRIBUTE                = 125
EFFECT_REMOVE_ATTRIBUTE             = 126
EFFECT_CHANGE_ATTRIBUTE             = 127
EFFECT_UPDATE_LEVEL                 = 130
EFFECT_CHANGE_LEVEL                 = 131
EFFECT_UPDATE_RANK                  = 132
EFFECT_CHANGE_RANK                  = 133
EFFECT_UPDATE_LSCALE                = 134
EFFECT_CHANGE_LSCALE                = 135
EFFECT_UPDATE_RSCALE                = 136
EFFECT_CHANGE_RSCALE                = 137
EFFECT_SET_POSITION                 = 140
EFFECT_SELF_DESTROY                 = 141
EFFECT_SELF_TOGRAVE                 = 142
EFFECT_DOUBLE_TRIBUTE               = 150
EFFECT_DECREASE_TRIBUTE             = 151
EFFECT_DECREASE_TRIBUTE_SET         = 152
EFFECT_EXTRA_RELEASE                = 153
EFFECT_TRIBUTE_LIMIT                = 154
EFFECT_EXTRA_RELEASE_SUM            = 155
EFFECT_TRIPLE_TRIBUTE               = 156
EFFECT_ADD_EXTRA_TRIBUTE            = 157
EFFECT_EXTRA_RELEASE_NONSUM         = 158
EFFECT_PUBLIC                       = 160
EFFECT_COUNTER_PERMIT               = 0x10000
EFFECT_COUNTER_LIMIT                = 0x20000
EFFECT_RCOUNTER_REPLACE             = 0x30000
EFFECT_LPCOST_CHANGE                = 170
EFFECT_LPCOST_REPLACE               = 171
EFFECT_SKIP_DP                      = 180
EFFECT_SKIP_SP                      = 181
EFFECT_SKIP_M1                      = 182
EFFECT_SKIP_BP                      = 183
EFFECT_SKIP_M2                      = 184
EFFECT_CANNOT_BP                    = 185
EFFECT_CANNOT_M2                    = 186
EFFECT_CANNOT_EP                    = 187
EFFECT_SKIP_TURN                    = 188
EFFECT_SKIP_EP                      = 189
EFFECT_DEFENSE_ATTACK               = 190
EFFECT_MUST_ATTACK                  = 191
EFFECT_FIRST_ATTACK                 = 192
EFFECT_ATTACK_ALL                   = 193
EFFECT_EXTRA_ATTACK                 = 194
--EFFECT_MUST_BE_ATTACKED             = 195 --deprecated
EFFECT_ONLY_BE_ATTACKED             = 196
EFFECT_ATTACK_DISABLED              = 197
EFFECT_CHANGE_BATTLE_STAT           = 198
EFFECT_NO_BATTLE_DAMAGE             = 200
EFFECT_AVOID_BATTLE_DAMAGE          = 201
EFFECT_REFLECT_BATTLE_DAMAGE        = 202
EFFECT_PIERCE                       = 203
EFFECT_BATTLE_DESTROY_REDIRECT      = 204
EFFECT_BATTLE_DAMAGE_TO_EFFECT      = 205
EFFECT_BOTH_BATTLE_DAMAGE           = 206
EFFECT_ALSO_BATTLE_DAMAGE           = 207
EFFECT_CHANGE_BATTLE_DAMAGE         = 208
EFFECT_TOSS_COIN_REPLACE            = 220
EFFECT_TOSS_DICE_REPLACE            = 221
EFFECT_TOSS_COIN_CHOOSE             = 222
EFFECT_TOSS_DICE_CHOOSE             = 223
EFFECT_FUSION_MATERIAL              = 230
EFFECT_CHAIN_MATERIAL               = 231
EFFECT_SYNCHRO_MATERIAL             = 232
EFFECT_XYZ_MATERIAL                 = 233
EFFECT_FUSION_SUBSTITUTE            = 234
EFFECT_CANNOT_BE_FUSION_MATERIAL    = 235
EFFECT_CANNOT_BE_SYNCHRO_MATERIAL   = 236
EFFECT_SYNCHRO_MATERIAL_CUSTOM      = 237
EFFECT_CANNOT_BE_XYZ_MATERIAL       = 238
EFFECT_CANNOT_BE_LINK_MATERIAL      = 239
EFFECT_SYNCHRO_LEVEL                = 240
EFFECT_RITUAL_LEVEL                 = 241
EFFECT_XYZ_LEVEL                    = 242
EFFECT_EXTRA_RITUAL_MATERIAL        = 243
EFFECT_NONTUNER                     = 244
EFFECT_OVERLAY_REMOVE_REPLACE       = 245
--EFFECT_SCRAP_CHIMERA                = 246 --deprecated
--EFFECT_TUNE_MAGICIAN_X              = 247 --deprecated
EFFECT_CANNOT_BE_MATERIAL           = 248
EFFECT_PRE_MONSTER                  = 250
EFFECT_MATERIAL_CHECK               = 251
EFFECT_DISABLE_FIELD                = 260
EFFECT_USE_EXTRA_MZONE              = 261
EFFECT_USE_EXTRA_SZONE              = 262
EFFECT_MAX_MZONE                    = 263
EFFECT_MAX_SZONE                    = 264
EFFECT_FORCE_MZONE                  = 265
EFFECT_BECOME_LINKED_ZONE           = 266
EFFECT_OPPO_CHOOSES_SPSUMMON_ZONE   = 267
EFFECT_HAND_LIMIT                   = 270
EFFECT_DRAW_COUNT                   = 271
EFFECT_SPIRIT_DONOT_RETURN          = 280
EFFECT_SPIRIT_MAYNOT_RETURN         = 281
EFFECT_CHANGE_ENVIRONMENT           = 290
EFFECT_NECRO_VALLEY                 = 291
EFFECT_FORBIDDEN                    = 292
EFFECT_NECRO_VALLEY_IM              = 293
EFFECT_REVERSE_DECK                 = 294
EFFECT_REMOVE_BRAINWASHING          = 295
EFFECT_BP_TWICE                     = 296
EFFECT_UNIQUE_CHECK                 = 297
EFFECT_MATCH_KILL                   = 300
EFFECT_SYNCHRO_CHECK                = 310
EFFECT_QP_ACT_IN_NTPHAND            = 311
EFFECT_MUST_BE_MATERIAL             = 312
EFFECT_TO_GRAVE_REDIRECT_CB         = 313
EFFECT_CHANGE_LEVEL_FINAL           = 314
EFFECT_CHANGE_RANK_FINAL            = 315
EFFECT_MUST_BE_FMATERIAL            = 316
EFFECT_MUST_BE_XMATERIAL            = 317
EFFECT_MUST_BE_LMATERIAL            = 318
EFFECT_SPSUMMON_PROC_G              = 320
EFFECT_SPSUMMON_COUNT_LIMIT         = 330
EFFECT_LEFT_SPSUMMON_COUNT          = 331
EFFECT_CANNOT_SELECT_BATTLE_TARGET  = 332
EFFECT_CANNOT_SELECT_EFFECT_TARGET  = 333
EFFECT_ADD_SETCODE                  = 334
EFFECT_NO_EFFECT_DAMAGE             = 335
EFFECT_UNSUMMONABLE_CARD            = 336
EFFECT_DISCARD_COST_CHANGE          = 338
EFFECT_HAND_SYNCHRO                 = 339
EFFECT_ONLY_ATTACK_MONSTER          = 343
EFFECT_MUST_ATTACK_MONSTER          = 344
EFFECT_PATRICIAN_OF_DARKNESS        = 345
EFFECT_EXTRA_ATTACK_MONSTER         = 346
EFFECT_UNION_STATUS                 = 347
EFFECT_OLDUNION_STATUS              = 348
EFFECT_REMOVE_SETCODE               = 349
EFFECT_CHANGE_SETCODE               = 350
EFFECT_EXTRA_FUSION_MATERIAL        = 352
EFFECT_TUNER_MATERIAL_LIMIT         = 353
EFFECT_EXTRA_MATERIAL               = 358 --not defined by the core
EFFECT_EXTRA_PENDULUM_SUMMON        = 360
EFFECT_IRON_WALL                    = 361
EFFECT_CANNOT_LOSE_DECK             = 400
EFFECT_CANNOT_LOSE_LP               = 401
EFFECT_CANNOT_LOSE_EFFECT           = 402
EFFECT_BP_FIRST_TURN                = 403
EFFECT_UNSTOPPABLE_ATTACK           = 404
EFFECT_ALLOW_NEGATIVE               = 405
EFFECT_SELF_ATTACK                  = 406
EFFECT_BECOME_QUICK                 = 407
EFFECT_LEVEL_RANK                   = 408
EFFECT_RANK_LEVEL                   = 409
EFFECT_LEVEL_RANK_S                 = 410
EFFECT_RANK_LEVEL_S                 = 411
EFFECT_UPDATE_LINK                  = 420
EFFECT_CHANGE_LINK                  = 421
EFFECT_CHANGE_LINK_FINAL            = 422
EFFECT_ADD_LINKMARKER               = 423
EFFECT_REMOVE_LINKMARKER            = 424
EFFECT_CHANGE_LINKMARKER            = 425
EFFECT_FORCE_NORMAL_SUMMON_POSITION = 426
EFFECT_FORCE_SPSUMMON_POSITION      = 427
EFFECT_DARKNESS_HIDE                = 428
EFFECT_NORMAL_SUMMON_FACEUP_DEFENSE = 429
EFFECT_FUSION_MAT_RESTRICTION       = 73941492+TYPE_FUSION
EFFECT_SYNCHRO_MAT_RESTRICTION      = 73941492+TYPE_SYNCHRO
EFFECT_XYZ_MAT_RESTRICTION          = 73941492+TYPE_XYZ
EFFECT_SYNCHRO_MAT_FROM_HAND        = 97682931
EFFECT_XYZ_MAT_FROM_GRAVE           = 511002793
EFFECT_SPELL_XYZ_MAT                = 511000189 --Solid Overlay and similar cards
EFFECT_EQUIP_SPELL_XYZ_MAT          = 511001175
EFFECT_ORICHALCUM_CHAIN             = 511002116
EFFECT_DOUBLE_XYZ_MATERIAL          = 511001225
EFFECT_SATELLARKNIGHT_CAPELLA       = 86466163
EFFECT_STAR_SERAPH_SOVEREIGNTY      = 91110378
EFFECT_COST_REPLACE                 = 84012625
--Events
EVENT_STARTUP              = 1000
EVENT_FLIP                 = 1001
EVENT_FREE_CHAIN           = 1002
EVENT_DESTROY              = 1010
EVENT_REMOVE               = 1011
EVENT_TO_HAND              = 1012
EVENT_TO_DECK              = 1013
EVENT_TO_GRAVE             = 1014
EVENT_LEAVE_FIELD          = 1015
EVENT_CHANGE_POS           = 1016
EVENT_RELEASE              = 1017
EVENT_DISCARD              = 1018
EVENT_LEAVE_FIELD_P        = 1019
EVENT_CHAIN_SOLVING        = 1020
EVENT_CHAIN_ACTIVATING     = 1021
EVENT_CHAIN_SOLVED         = 1022
--EVENT_CHAIN_ACTIVATED      = 1023 --deprecated
EVENT_CHAIN_NEGATED        = 1024
EVENT_CHAIN_DISABLED       = 1025
EVENT_CHAIN_END            = 1026
EVENT_CHAINING             = 1027
EVENT_BECOME_TARGET        = 1028
EVENT_DESTROYED            = 1029
EVENT_MOVE                 = 1030
EVENT_LEAVE_GRAVE          = 1031
EVENT_ADJUST               = 1040
EVENT_BREAK_EFFECT         = 1050
EVENT_SUMMON_SUCCESS       = 1100
EVENT_FLIP_SUMMON_SUCCESS  = 1101
EVENT_SPSUMMON_SUCCESS     = 1102
EVENT_SUMMON               = 1103
EVENT_FLIP_SUMMON          = 1104
EVENT_SPSUMMON             = 1105
EVENT_MSET                 = 1106
EVENT_SSET                 = 1107
EVENT_BE_MATERIAL          = 1108
EVENT_BE_PRE_MATERIAL      = 1109
EVENT_DRAW                 = 1110
EVENT_DAMAGE               = 1111
EVENT_RECOVER              = 1112
EVENT_PREDRAW              = 1113
EVENT_SUMMON_NEGATED       = 1114
EVENT_FLIP_SUMMON_NEGATED  = 1115
EVENT_SPSUMMON_NEGATED     = 1116
EVENT_CONTROL_CHANGED      = 1120
EVENT_EQUIP                = 1121
EVENT_ATTACK_ANNOUNCE      = 1130
EVENT_BE_BATTLE_TARGET     = 1131
EVENT_BATTLE_START         = 1132
EVENT_BATTLE_CONFIRM       = 1133
EVENT_PRE_DAMAGE_CALCULATE = 1134
EVENT_DAMAGE_CALCULATING   = 1135 --deprecated
EVENT_PRE_BATTLE_DAMAGE    = 1136
EVENT_BATTLE_END           = 1137 --deprecated
EVENT_BATTLED              = 1138
EVENT_BATTLE_DESTROYING    = 1139
EVENT_BATTLE_DESTROYED     = 1140
EVENT_DAMAGE_STEP_END      = 1141
EVENT_ATTACK_DISABLED      = 1142
EVENT_BATTLE_DAMAGE        = 1143
EVENT_TOSS_DICE            = 1150
EVENT_TOSS_COIN            = 1151
EVENT_TOSS_COIN_NEGATE     = 1152
EVENT_TOSS_DICE_NEGATE     = 1153
EVENT_LEVEL_UP             = 1200
EVENT_PAY_LPCOST           = 1201
EVENT_DETACH_MATERIAL      = 1202
EVENT_TURN_END             = 1210
EVENT_CONFIRM              = 1211
EVENT_TOHAND_CONFIRM       = 1212
EVENT_PHASE                = 0x1000
EVENT_PHASE_START          = 0x2000
EVENT_ADD_COUNTER          = 0x10000
EVENT_REMOVE_COUNTER       = 0x20000
EVENT_CUSTOM               = 0x10000000
--Categories
CATEGORY_DESTROY        = 0x1
CATEGORY_RELEASE        = 0x2
CATEGORY_REMOVE         = 0x4
CATEGORY_TOHAND         = 0x8
CATEGORY_TODECK         = 0x10
CATEGORY_TOGRAVE        = 0x20
CATEGORY_DECKDES        = 0x40
CATEGORY_HANDES         = 0x80
CATEGORY_SUMMON         = 0x100
CATEGORY_SPECIAL_SUMMON = 0x200
CATEGORY_TOKEN          = 0x400
CATEGORY_FLIP           = 0x800
CATEGORY_POSITION       = 0x1000
CATEGORY_CONTROL        = 0x2000
CATEGORY_DISABLE        = 0x4000
CATEGORY_DISABLE_SUMMON = 0x8000
CATEGORY_DRAW           = 0x10000
CATEGORY_SEARCH         = 0x20000
CATEGORY_EQUIP          = 0x40000
CATEGORY_DAMAGE         = 0x80000
CATEGORY_RECOVER        = 0x100000
CATEGORY_ATKCHANGE      = 0x200000
CATEGORY_DEFCHANGE      = 0x400000
CATEGORY_COUNTER        = 0x800000
CATEGORY_COIN           = 0x1000000
CATEGORY_DICE           = 0x2000000
CATEGORY_LEAVE_GRAVE    = 0x4000000
CATEGORY_LVCHANGE       = 0x8000000
CATEGORY_NEGATE         = 0x10000000
CATEGORY_ANNOUNCE       = 0x20000000
CATEGORY_FUSION_SUMMON  = 0x40000000
CATEGORY_TOEXTRA        = 0x80000000
CATEGORY_SET            = 0x100000000
--Hints
HINT_EVENT        = 1
HINT_MESSAGE      = 2
HINT_SELECTMSG    = 3
HINT_OPSELECTED   = 4
HINT_EFFECT       = 5
HINT_RACE         = 6
HINT_ATTRIB       = 7
HINT_CODE         = 8
HINT_NUMBER       = 9
HINT_CARD         = 10
HINT_ZONE         = 11
HINT_SKILL        = 200
HINT_SKILL_COVER  = 201
HINT_SKILL_FLIP   = 202
HINT_SKILL_REMOVE = 203
--Card Hints
CHINT_TURN        = 1
CHINT_CARD        = 2
CHINT_RACE        = 3
CHINT_ATTRIBUTE   = 4
CHINT_NUMBER      = 5
CHINT_DESC_ADD    = 6
CHINT_DESC_REMOVE = 7
--Player hints
PHINT_DESC_ADD    = 6
PHINT_DESC_REMOVE = 7
--Opcode
OPCODE_ADD           = 0x4000000000000000
OPCODE_SUB           = 0x4000000100000000
OPCODE_MUL           = 0x4000000200000000
OPCODE_DIV           = 0x4000000300000000
OPCODE_AND           = 0x4000000400000000
OPCODE_OR            = 0x4000000500000000
OPCODE_NEG           = 0x4000000600000000
OPCODE_NOT           = 0x4000000700000000
OPCODE_BAND          = 0x4000000800000000
OPCODE_BOR           = 0x4000000900000000
OPCODE_BNOT          = 0x4000001000000000
OPCODE_BXOR          = 0x4000001100000000
OPCODE_LSHIFT        = 0x4000001200000000
OPCODE_RSHIFT        = 0x4000001300000000
OPCODE_ALLOW_ALIASES = 0x4000001400000000
OPCODE_ALLOW_TOKENS  = 0x4000001500000000
OPCODE_ISCODE        = 0x4000010000000000
OPCODE_ISSETCARD     = 0x4000010100000000
OPCODE_ISTYPE        = 0x4000010200000000
OPCODE_ISRACE        = 0x4000010300000000
OPCODE_ISATTRIBUTE   = 0x4000010400000000
OPCODE_GETCODE       = 0x4000010500000000
OPCODE_GETSETCARD    = 0x4000010600000000
OPCODE_GETTYPE       = 0x4000010700000000
OPCODE_GETRACE       = 0x4000010800000000
OPCODE_GETATTRIBUTE  = 0x4000010900000000
--Damage related constants
DOUBLE_DAMAGE      = 0x80000000
HALF_DAMAGE        = 0x80000001
--Hint Messages
HINTMSG_RELEASE         = 500
HINTMSG_DISCARD         = 501
HINTMSG_DESTROY         = 502
HINTMSG_REMOVE          = 503
HINTMSG_TOGRAVE         = 504
HINTMSG_RTOHAND         = 505
HINTMSG_ATOHAND         = 506
HINTMSG_TODECK          = 507
HINTMSG_SUMMON          = 508
HINTMSG_SPSUMMON        = 509
HINTMSG_SET             = 510
HINTMSG_FMATERIAL       = 511
HINTMSG_SMATERIAL       = 512
HINTMSG_XMATERIAL       = 513
HINTMSG_FACEUP          = 514
HINTMSG_FACEDOWN        = 515
HINTMSG_ATTACK          = 516
HINTMSG_DEFENSE         = 517
HINTMSG_EQUIP           = 518
HINTMSG_REMOVEXYZ       = 519
HINTMSG_CONTROL         = 520
HINTMSG_DESREPLACE      = 521
HINTMSG_FACEUPATTACK    = 522
HINTMSG_FACEUPDEFENSE   = 523
HINTMSG_FACEDOWNATTACK  = 524
HINTMSG_FACEDOWNDEFENSE = 525
HINTMSG_CONFIRM         = 526
HINTMSG_TOFIELD         = 527
HINTMSG_POSCHANGE       = 528
HINTMSG_SELF            = 529
HINTMSG_OPPO            = 530
HINTMSG_TRIBUTE         = 531
HINTMSG_DEATTACHFROM    = 532
HINTMSG_LMATERIAL       = 533
HINTMSG_ATTACKTARGET    = 549
HINTMSG_EFFECT          = 550
HINTMSG_TARGET          = 551
HINTMSG_COIN            = 552
HINTMSG_DICE            = 553
HINTMSG_CARDTYPE        = 554
HINTMSG_OPTION          = 555
HINTMSG_RESOLVEEFFECT   = 556
HINTMSG_SELECT          = 560
HINTMSG_POSITION        = 561
HINTMSG_ATTRIBUTE       = 562
HINTMSG_RACE            = 563
HINTMSG_CODE            = 564
HINTMSG_NUMBER          = 565
HINTMSG_EFFACTIVATE     = 566
HINTMSG_LVRANK          = 567
HINTMSG_RESOLVECARD     = 568
HINTMSG_ZONE            = 569
HINTMSG_DISABLEZONE     = 570
HINTMSG_TOZONE          = 571
HINTMSG_COUNTER         = 572
HINTMSG_NEGATE          = 575
HINTMSG_ATKDEF          = 576
HINTMSG_APPLYTO         = 577
HINTMSG_ATTACH          = 578
HINTMSG_RTOGRAVE        = 579
--Selects
SELECT_HEADS = 60
SELECT_TAILS = 61
--Card type declarations
DECLTYPE_MONSTER = 70
DECLTYPE_SPELL   = 71
DECLTYPE_TRAP    = 72
--Timings
TIMING_DRAW_PHASE       = 0x1
TIMING_STANDBY_PHASE    = 0x2
TIMING_MAIN_END         = 0x4
TIMING_BATTLE_START     = 0x8
TIMING_BATTLE_END       = 0x10
TIMING_END_PHASE        = 0x20
TIMING_SUMMON           = 0x40
TIMING_SPSUMMON         = 0x80
TIMING_FLIPSUMMON       = 0x100
TIMING_MSET             = 0x200
TIMING_SSET             = 0x400
TIMING_POS_CHANGE       = 0x800
TIMING_ATTACK           = 0x1000
TIMING_DAMAGE_STEP      = 0x2000
TIMING_DAMAGE_CAL       = 0x4000
TIMING_CHAIN_END        = 0x8000
TIMING_DRAW             = 0x10000
TIMING_DAMAGE           = 0x20000
TIMING_RECOVER          = 0x40000
TIMING_DESTROY          = 0x80000
TIMING_REMOVE           = 0x100000
TIMING_TOHAND           = 0x200000
TIMING_TODECK           = 0x400000
TIMING_TOGRAVE          = 0x800000
TIMING_BATTLE_PHASE     = 0x1000000
TIMING_EQUIP            = 0x2000000
TIMING_BATTLE_STEP_END  = 0x4000000
TIMING_BATTLED          = 0x8000000
TIMINGS_CHECK_MONSTER   = 0x1c0
TIMINGS_CHECK_MONSTER_E = 0x1e0
--Global flags
GLOBALFLAG_DECK_REVERSE_CHECK  = 0x1
GLOBALFLAG_BRAINWASHING_CHECK  = 0x2
GLOBALFLAG_DELAYED_QUICKEFFECT = 0x8
GLOBALFLAG_DETACH_EVENT        = 0x10
GLOBALFLAG_SPSUMMON_COUNT      = 0x40
GLOBALFLAG_SELF_TOGRAVE        = 0x100
GLOBALFLAG_SPSUMMON_ONCE       = 0x200
--Count_codes
EFFECT_COUNT_CODE_OATH   = 0x1
EFFECT_COUNT_CODE_DUEL   = 0x2
EFFECT_COUNT_CODE_SINGLE = 0x4
EFFECT_COUNT_CODE_CHAIN  = 0x8
--Duel Modes
DUEL_TEST_MODE                        = 0x1
DUEL_ATTACK_FIRST_TURN                = 0x2
DUEL_USE_TRAPS_IN_NEW_CHAIN           = 0x4
DUEL_6_STEP_BATLLE_STEP               = 0x8
DUEL_PSEUDO_SHUFFLE                   = 0x10
DUEL_TRIGGER_WHEN_PRIVATE_KNOWLEDGE   = 0x20
DUEL_SIMPLE_AI                        = 0x40
DUEL_RELAY                            = 0x80
DUEL_OCG_OBSOLETE_IGNITION            = 0x100
DUEL_OBSOLETE_IGNITION                = DUEL_OCG_OBSOLETE_IGNITION
DUEL_1ST_TURN_DRAW                    = 0x200
DUEL_1_FIELD                          = 0x400
DUEL_PZONE                            = 0x800
DUEL_SEPARATE_PZONE                   = 0x1000
DUEL_EMZONE                           = 0x2000
DUEL_FSX_MMZONE                       = 0x4000
DUEL_TRAP_MONSTERS_NOT_USE_ZONE       = 0x8000
DUEL_RETURN_TO_DECK_TRIGGERS          = 0x10000
DUEL_TRIGGER_ONLY_IN_LOCATION         = 0x20000
DUEL_SPSUMMON_ONCE_OLD_NEGATE         = 0x40000
DUEL_CANNOT_SUMMON_OATH_OLD           = 0x80000
DUEL_NO_STANDBY_PHASE                 = 0x100000
DUEL_NO_MAIN_PHASE_2                  = 0x200000
DUEL_3_COLUMNS_FIELD                  = 0x400000
DUEL_DRAW_UNTIL_5                     = 0x800000
DUEL_NO_HAND_LIMIT                    = 0x1000000
DUEL_UNLIMITED_SUMMONS                = 0x2000000
DUEL_INVERTED_QUICK_PRIORITY          = 0x4000000
DUEL_EQUIP_NOT_SENT_IF_MISSING_TARGET = 0x8000000
DUEL_0_ATK_DESTROYED                  = 0x10000000
DUEL_STORE_ATTACK_REPLAYS             = 0x20000000
DUEL_SINGLE_CHAIN_IN_DAMAGE_SUBSTEP   = 0x40000000
DUEL_CAN_REPOS_IF_NON_SUMPLAYER       = 0x80000000
DUEL_TCG_SEGOC_NONPUBLIC              = 0x100000000
DUEL_TCG_SEGOC_FIRSTTRIGGER           = 0x200000000
DUEL_TCG_FAST_EFFECT_IGNITION         = 0x400000000
DUEL_EXTRA_DECK_RITUAL                = 0x800000000
DUEL_NORMAL_SUMMON_FACEUP_DEF         = 0x1000000000
--Compost flags for duel modes
DUEL_MODE_SPEED = (DUEL_3_COLUMNS_FIELD | DUEL_NO_MAIN_PHASE_2 | DUEL_TRIGGER_ONLY_IN_LOCATION)
DUEL_MODE_RUSH  = (DUEL_3_COLUMNS_FIELD | DUEL_NO_MAIN_PHASE_2 | DUEL_NO_STANDBY_PHASE | DUEL_1ST_TURN_DRAW | DUEL_INVERTED_QUICK_PRIORITY | DUEL_DRAW_UNTIL_5 | DUEL_NO_HAND_LIMIT | DUEL_UNLIMITED_SUMMONS | DUEL_TRIGGER_ONLY_IN_LOCATION | DUEL_EXTRA_DECK_RITUAL)
DUEL_MODE_MR1   = (DUEL_OCG_OBSOLETE_IGNITION | DUEL_1ST_TURN_DRAW | DUEL_1_FIELD | DUEL_SPSUMMON_ONCE_OLD_NEGATE | DUEL_RETURN_TO_DECK_TRIGGERS | DUEL_CANNOT_SUMMON_OATH_OLD)
DUEL_MODE_GOAT  = (DUEL_MODE_MR1 | DUEL_TCG_FAST_EFFECT_IGNITION | DUEL_USE_TRAPS_IN_NEW_CHAIN | DUEL_6_STEP_BATLLE_STEP | DUEL_TRIGGER_WHEN_PRIVATE_KNOWLEDGE | DUEL_EQUIP_NOT_SENT_IF_MISSING_TARGET | DUEL_0_ATK_DESTROYED | DUEL_STORE_ATTACK_REPLAYS | DUEL_SINGLE_CHAIN_IN_DAMAGE_SUBSTEP | DUEL_CAN_REPOS_IF_NON_SUMPLAYER | DUEL_TCG_SEGOC_NONPUBLIC | DUEL_TCG_SEGOC_FIRSTTRIGGER)
DUEL_MODE_MR2   = (DUEL_1ST_TURN_DRAW | DUEL_1_FIELD | DUEL_SPSUMMON_ONCE_OLD_NEGATE | DUEL_RETURN_TO_DECK_TRIGGERS | DUEL_CANNOT_SUMMON_OATH_OLD)
DUEL_MODE_MR3   = (DUEL_PZONE | DUEL_SEPARATE_PZONE | DUEL_SPSUMMON_ONCE_OLD_NEGATE | DUEL_RETURN_TO_DECK_TRIGGERS | DUEL_CANNOT_SUMMON_OATH_OLD)
DUEL_MODE_MR4   = (DUEL_PZONE | DUEL_EMZONE | DUEL_SPSUMMON_ONCE_OLD_NEGATE | DUEL_RETURN_TO_DECK_TRIGGERS | DUEL_CANNOT_SUMMON_OATH_OLD)
DUEL_MODE_MR5   = (DUEL_PZONE | DUEL_EMZONE | DUEL_FSX_MMZONE | DUEL_TRAP_MONSTERS_NOT_USE_ZONE | DUEL_TRIGGER_ONLY_IN_LOCATION)
DUEL_OBSOLETE_RULING = DUEL_MODE_MR1
--Activity counters
--global: 1-6 (binary: 5,6) ; custom: 1-5,7 (binary: 1-5)
ACTIVITY_SUMMON       = 1
ACTIVITY_NORMALSUMMON = 2
ACTIVITY_SPSUMMON     = 3
ACTIVITY_FLIPSUMMON   = 4
ACTIVITY_ATTACK       = 5
ACTIVITY_BATTLE_PHASE = 6 -- not available in custom counter
ACTIVITY_CHAIN        = 7 -- only available in custom counter
--Announce type
ANNOUNCE_CARD        = 0x7
ANNOUNCE_CARD_FILTER = 0x8
--Commonly used hardcoded effects
EFFECT_ARS_MAGNA_CITRINITAS  = 37279096
EFFECT_CAN_BE_TUNER          = 30765615 --Uses "Ringowurm"'s code, hardcoding effects that treat the card as Tuner only optionally (for a Synchro Summon)
EFFECT_CLEAR_WALL            = 6089145
EFFECT_CLEAR_WORLD_IMMUNE    = 97811903
EFFECT_CYBERDARK_WORLD       = 64753988
EFFECT_FORMUD_SKIPPER        = 50366775
EFFECT_GOLDEN_ALLURE_QUEEN   = 95937545
EFFECT_ICEBARRIER_REPLACE    = 18319762
EFFECT_MULTIPLE_TUNERS       = 21142671
EFFECT_SUPREME_CASTLE        = 72043279
EFFECT_SYNSUB_NORDIC         = 61777313
--Effect markers
EFFECT_MARKER_DETACH_XMAT  = 511002571
EFFECT_MARKER_CARDIAN      = 511001692
EFFECT_MARKER_THUNDRA      = 12081875
EFFECT_MARKER_ALLURE_LVUP  = 511310036
EFFECT_MARKER_TELLAR       = 58858807
EFFECT_MARKER_DRAGON_RULER = 4965193
--Old names for effect markers (deprecated; new ones should NOT be added here)
REGISTER_FLAG_DETACH_XMAT  = EFFECT_MARKER_DETACH_XMAT
REGISTER_FLAG_CARDIAN      = EFFECT_MARKER_CARDIAN
REGISTER_FLAG_THUNDRA      = EFFECT_MARKER_THUNDRA
REGISTER_FLAG_ALLURE_LVUP  = EFFECT_MARKER_ALLURE_LVUP
REGISTER_FLAG_TELLAR       = EFFECT_MARKER_TELLAR
REGISTER_FLAG_DRAGON_RULER = EFFECT_MARKER_DRAGON_RULER
--Flags for the various filters in the fusion procedure
FUSPROC_NOTFUSION  = 0x100
FUSPROC_CONTACTFUS = 0x200
FUSPROC_LISTEDMATS = 0x400
FUSPROC_NOLIMIT    = 0x800
FUSPROC_CANCELABLE = 0X1000
--Flags for the type of ritual sumon
RITPROC_EQUAL      = 0x1
RITPROC_GREATER    = 0x2
--Material types constant
MATERIAL_FUSION    = 0x1<<32
MATERIAL_SYNCHRO   = 0x2<<32
MATERIAL_XYZ       = 0x4<<32
MATERIAL_LINK      = 0x8<<32
--Victory Reasons
WIN_REASON_EXODIA              = 0x10
WIN_REASON_FINAL_COUNTDOWN     = 0x11
WIN_REASON_VENNOMINAGA         = 0x12
WIN_REASON_CREATORGOD          = 0x13
WIN_REASON_EXODIUS             = 0x14
WIN_REASON_DESTINY_BOARD       = 0x15
WIN_REASON_LAST_TURN           = 0x16
WIN_REASON_PUPPET_LEO          = 0x17
WIN_REASON_DISASTER_LEO        = 0x18
WIN_REASON_JACKPOT7            = 0x19
WIN_REASON_RELAY_SOUL          = 0x1a
WIN_REASON_GHOSTRICK_MISCHIEF  = 0x1b
WIN_REASON_PHANTASM_SPIRAL     = 0x1c
WIN_REASON_FA_WINNERS          = 0x1d
WIN_REASON_FLYING_ELEPHANT     = 0x1e
WIN_REASON_EXODIA_DEFENDER     = 0x1f
--WIN_REASON_MATCH_WINNER        = 0x20 -not used by any card due to EFFECT_MATCH_KILL
WIN_REASON_TRUE_EXODIA         = 0x21
WIN_REASON_FINAL_DRAW          = 0x22
WIN_REASON_CREATOR_MIRACLE     = 0x30
--WIN_REASON_EVIL_1              = 0x51 --not used by any card
WIN_REASON_NUMBER_iC1000       = 0x52
WIN_REASON_ZERO_GATE           = 0x53
WIN_REASON_DEUCE               = 0x54
WIN_REASON_DECK_MASTER         = 0x56
WIN_REASON_DRAW_OF_FATE        = 0x57
WIN_REASON_MUSICAL_SUMO        = 0x58
WIN_REASON_SUMMER_SCHOOLWORK   = 0x59
Duel.LoadScript("card_counter_constants.lua")
Duel.LoadScript("archetype_setcode_constants.lua")
`,Ue=`type=(function()
	local oldf=type
	return function(o)
		local tp=oldf(o)
		if tp~="userdata" then return tp
		elseif o.GetOriginalCode then return "Card"
		elseif o.KeepAlive then return "Group"
		elseif o.SetLabelObject then return "Effect"
		else return "userdata"
		end
	end
end)()

local locations={
	[LOCATION_DECK]='"LOCATION_DECK"',
	[LOCATION_HAND]='"LOCATION_HAND"',
	[LOCATION_MZONE]='"LOCATION_MZONE"',
	[LOCATION_SZONE]='"LOCATION_SZONE"',
	[LOCATION_GRAVE]='"LOCATION_GRAVE"',
	[LOCATION_REMOVED]='"LOCATION_REMOVED"',
	[LOCATION_EXTRA]='"LOCATION_EXTRA"',
	[LOCATION_FZONE]='"LOCATION_FZONE"',
	[LOCATION_PZONE]='"LOCATION_PZONE"'
}

local positions={
	[POS_FACEUP]='"POS_FACEUP"',
	[POS_FACEUP_ATTACK]='"POS_FACEUP_ATTACK"',
	[POS_FACEUP_DEFENSE]='"POS_FACEUP_DEFENSE"',
	[POS_FACEDOWN]='"POS_FACEDOWN"',
	[POS_FACEDOWN_ATTACK]='"POS_FACEDOWN_ATTACK"',
	[POS_FACEDOWN_DEFENSE]='"POS_FACEDOWN_DEFENSE"',
	[POS_ATTACK]='"POS_ATTACK"',
	[POS_DEFENSE]='"POS_DEFENSE"'
}

local types={
	[TYPE_MONSTER]='"TYPE_MONSTER"',
	[TYPE_SPELL]='"TYPE_SPELL"',
	[TYPE_TRAP]='"TYPE_TRAP"',
	[TYPE_NORMAL]='"TYPE_NORMAL"',
	[TYPE_EFFECT]='"TYPE_EFFECT"',
	[TYPE_FUSION]='"TYPE_FUSION"',
	[TYPE_RITUAL]='"TYPE_RITUAL"',
	[TYPE_TRAPMONSTER]='"TYPE_TRAPMONSTER"',
	[TYPE_SPIRIT]='"TYPE_SPIRIT"',
	[TYPE_UNION]='"TYPE_UNION"',
	[TYPE_GEMINI]='"TYPE_GEMINI"',
	[TYPE_TUNER]='"TYPE_TUNER"',
	[TYPE_SYNCHRO]='"TYPE_SYNCHRO"',
	[TYPE_TOKEN]='"TYPE_TOKEN"',
	[TYPE_QUICKPLAY]='"TYPE_QUICKPLAY"',
	[TYPE_CONTINUOUS]='"TYPE_CONTINUOUS"',
	[TYPE_EQUIP]='"TYPE_EQUIP"',
	[TYPE_FIELD]='"TYPE_FIELD"',
	[TYPE_COUNTER]='"TYPE_COUNTER"',
	[TYPE_FLIP]='"TYPE_FLIP"',
	[TYPE_TOON]='"TYPE_TOON"',
	[TYPE_XYZ]='"TYPE_XYZ"',
	[TYPE_PENDULUM]='"TYPE_PENDULUM"',
	[TYPE_SPSUMMON]='"TYPE_SPSUMMON"',
	[TYPE_LINK]='"TYPE_LINK"',
	[TYPE_SKILL]='"TYPE_SKILL"',
	[TYPE_ACTION]='"TYPE_ACTION"',
	[TYPE_PLUS]='"TYPE_PLUS"',
	[TYPE_MINUS]='"TYPE_MINUS"',
	[TYPE_ARMOR]='"TYPE_ARMOR"',
	[TYPE_MAXIMUM]='"TYPE_MAXIMUM"'
}

local attributes={
	[ATTRIBUTE_EARTH]='"ATTRIBUTE_EARTH"',
	[ATTRIBUTE_WATER]='"ATTRIBUTE_WATER"',
	[ATTRIBUTE_FIRE]='"ATTRIBUTE_FIRE"',
	[ATTRIBUTE_WIND]='"ATTRIBUTE_WIND"',
	[ATTRIBUTE_LIGHT]='"ATTRIBUTE_LIGHT"',
	[ATTRIBUTE_DARK]='"ATTRIBUTE_DARK"',
	[ATTRIBUTE_DIVINE]='"ATTRIBUTE_DIVINE"'
}

local races={
	[RACE_WARRIOR]='"RACE_WARRIOR"',
	[RACE_SPELLCASTER]='"RACE_SPELLCASTER"',
	[RACE_FAIRY]='"RACE_FAIRY"',
	[RACE_FIEND]='"RACE_FIEND"',
	[RACE_ZOMBIE]='"RACE_ZOMBIE"',
	[RACE_MACHINE]='"RACE_MACHINE"',
	[RACE_AQUA]='"RACE_AQUA"',
	[RACE_PYRO]='"RACE_PYRO"',
	[RACE_ROCK]='"RACE_ROCK"',
	[RACE_WINGEDBEAST]='"RACE_WINGEDBEAST"',
	[RACE_PLANT]='"RACE_PLANT"',
	[RACE_INSECT]='"RACE_INSECT"',
	[RACE_THUNDER]='"RACE_THUNDER"',
	[RACE_DRAGON]='"RACE_DRAGON"',
	[RACE_BEAST]='"RACE_BEAST"',
	[RACE_BEASTWARRIOR]='"RACE_BEASTWARRIOR"',
	[RACE_DINOSAUR]='"RACE_DINOSAUR"',
	[RACE_FISH]='"RACE_FISH"',
	[RACE_SEASERPENT]='"RACE_SEASERPENT"',
	[RACE_REPTILE]='"RACE_REPTILE"',
	[RACE_PSYCHIC]='"RACE_PSYCHIC"',
	[RACE_DIVINE]='"RACE_DIVINE"',
	[RACE_CREATORGOD]='"RACE_CREATORGOD"',
	[RACE_WYRM]='"RACE_WYRM"',
	[RACE_CYBERSE]='"RACE_CYBERSE"'
}

local link_markers={
	[LINK_MARKER_BOTTOM_LEFT]='"LINK_MARKER_BOTTOM_LEFT"',
	[LINK_MARKER_BOTTOM]='"LINK_MARKER_BOTTOM"',
	[LINK_MARKER_BOTTOM_RIGHT]='"LINK_MARKER_BOTTOM_RIGHT"',
	[LINK_MARKER_LEFT]='"LINK_MARKER_LEFT"',
	[LINK_MARKER_RIGHT]='"LINK_MARKER_RIGHT"',
	[LINK_MARKER_TOP_LEFT]='"LINK_MARKER_TOP_LEFT"',
	[LINK_MARKER_TOP]='"LINK_MARKER_TOP"',
	[LINK_MARKER_TOP_RIGHT]='"LINK_MARKER_TOP_RIGHT"'
}

local function formatProperty(prop,prop_name,table)
	local str=''
	if prop~=0 then
		str=str .. ', "'.. prop_name .. '": [ '
		local need_comma=false
		for _,prop in Auxiliary.BitSplit(prop) do
			if table[prop] then
				if not need_comma then need_comma=true
				else str=str .. ', ' end
				str=str .. table[prop]
			end
		end
		str=str .. ' ]'
	end
	return str
end

local function prettyPrintCardRaw(c,fullInfo)
	local str='{ "code": ' .. c:GetCode() .. ', "original_code": ' ..c:GetOriginalCode()
	local location=c:GetLocation()
	local sequence=c:GetSequence()
	if c:IsLocation(LOCATION_FZONE) then
		location=LOCATION_FZONE
		sequence=0
	elseif c:IsLocation(LOCATION_PZONE) then
		location=LOCATION_PZONE
		if sequence~=6 and sequence>=4 then sequence=1
		else sequence=0 end
	end
	str=str .. ', "controller": ' .. tostring(c:GetControler())
	str=str .. ', "location": ' .. tostring(locations[location])
	str=str .. ', "position": ' .. tostring(positions[c:GetPosition()])
	str=str .. ', "sequence": ' .. tostring(sequence)
	if not fullInfo then
		return str .. ' }'
	end
	str=str .. formatProperty(c:GetType(),'type',types)
	str=str .. formatProperty(c:GetAttribute(),'attribute',attributes)
	str=str .. formatProperty(c:GetRace(),'race',races)
	local monster=c:IsMonster()
	if monster then
		if c:HasLevel() then
			str=str .. ', "level": ' .. c:GetLevel()
		end
		if c:IsType(TYPE_XYZ) then
			str=str .. ', "rank": ' .. c:GetRank()
		end
		if c:IsType(TYPE_LINK) then
			str=str .. ', "link_rating": ' .. c:GetLink()
		end
	end
	str=str .. formatProperty(c:GetLinkMarker(),'link_marker',link_markers)
	if monster then
		str=str .. ', "attack": ' .. c:GetAttack()
		if not c:IsType(TYPE_LINK) then
			str=str .. ', "defense": ' .. c:GetDefense()
		end
	end
	return str .. ' }'
end

function Debug.CardToString(c)
	return 'Card: ' .. prettyPrintCardRaw(c,true)
end

local function prettyPrintGroupRaw(g)
	local len=#g
	local str='{ "size": ' .. len
	if len>0 then
		str=str .. ', "cards": [ '
		local need_comma=false
		for tc in g:Iter() do
			if not need_comma then need_comma=true
			else str=str .. ', ' end
			str=str .. prettyPrintCardRaw(tc,false)
		end
		str=str .. ' ]'
	end
	return str .. ' }'
end

function Group.__tostring(g)
	return 'Group: ' .. prettyPrintGroupRaw(g)
end`,ve=`if not load then
	return
end
local function make_deprecated_function_alias(old_funcname,new_funcname)
	load(old_funcname .. [[= function(...)
		Debug.PrintStacktrace()
		Debug.Message("]] .. old_funcname .. [[ is deprecated, use ]] .. new_funcname .. [[ instead.")
		return load("return ]] .. new_funcname .. [[(...)")(...)
	end]],"make_deprecated_function_alias")()
end
local function make_deprecated_function_no_replacement(old_funcname,message)
	load(old_funcname .. [[=
		(function()
			local oldfunc=]] .. old_funcname .. [[
			return function(...)
				Debug.PrintStacktrace()
				Debug.Message("]] .. old_funcname .. [[ is deprecated and will be removed. ]] .. message .. [[")
				return oldfunc(...)
			end
		end)()]],"make_deprecated_function_no_replacement")()
end
local function make_deleted_replaced_function(old_funcname,new_funcname)
	load(old_funcname .. [[= function()
		error("]].. old_funcname ..[[ was deleted. Use ]] .. new_funcname .. [[ instead.",2)
	end]])()
end

local function make_deleted_function(funcname,message)
	load(funcname .. [[= function()
		error("]].. funcname ..[[ was removed. ]] .. message .. [[",2)
	end]])()
end

--Functions deprecated since version 41.0:
make_deprecated_function_no_replacement("Duel.GetEnvironment", "You should use Duel.IsEnvironment to check if a field spell is active on the field.")
make_deprecated_function_no_replacement("Duel.GetTributeCount", "You should use Duel.CheckTribute and relative functions to check if a monster can be tribute summoned.")
make_deprecated_function_alias("Auxiliary.selfbanishcost","Cost.SelfBanish")
make_deprecated_function_alias("Auxiliary.SelfBanishCost","Cost.SelfBanish")
make_deprecated_function_alias("Auxiliary.DiscardCost","Cost.Discard")
make_deprecated_function_alias("Auxiliary.dxmcostgen","Cost.DetachFromSelf")
make_deprecated_function_alias("Auxiliary.selfreleasecost","Cost.SelfRelease")
make_deprecated_function_alias("Auxiliary.SelfReleaseCost","Cost.SelfRelease")
make_deprecated_function_alias("Auxiliary.SelfTributeCost","Cost.SelfRelease")
make_deprecated_function_alias("Auxiliary.SelfToGraveCost","Cost.SelfToGrave")
make_deprecated_function_alias("Auxiliary.SelfToHandCost","Cost.SelfToHand")
make_deprecated_function_alias("Auxiliary.SelfToDeckCost","Cost.SelfToDeck")
make_deprecated_function_alias("Auxiliary.SelfToExtraCost","Cost.SelfToExtra")
make_deprecated_function_alias("Auxiliary.SelfDiscardCost","Cost.SelfDiscard")
make_deprecated_function_alias("Auxiliary.SelfDiscardToGraveCost","Cost.SelfDiscardToGrave")
make_deprecated_function_alias("Auxiliary.SelfRevealCost","Cost.SelfReveal")

--Functions deprecated since version 40.0 and deleted in 41.0:
make_deleted_replaced_function("Auxiliary.AskAny","Duel.AskAny")
make_deleted_replaced_function("Auxiliary.AskEveryone","Duel.AskEveryone")
make_deleted_replaced_function("Auxiliary.AnnounceAnotherAttribute","Duel.AnnounceAnotherAttribute")
make_deleted_replaced_function("Auxiliary.AnnounceAnotherRace","Duel.AnnounceAnotherRace")
make_deleted_replaced_function("Auxiliary.SelectEffect","Duel.SelectEffect")
make_deleted_replaced_function("Auxiliary.PlayFieldSpell","Duel.ActivateFieldSpell")
make_deleted_replaced_function("Auxiliary.CheckPendulumZones","Duel.CheckPendulumZones")
make_deleted_replaced_function("Auxiliary.nzatk","Card.HasNonZeroAttack")
make_deleted_replaced_function("Auxiliary.nzdef","Card.HasNonZeroDefense")
make_deleted_replaced_function("Auxiliary.disfilter1","Card.IsNegatableMonster")
make_deleted_replaced_function("Auxiliary.disfilter2","Card.IsNegatableSpellTrap")
make_deleted_replaced_function("Auxiliary.disfilter3","Card.IsNegatable")
make_deleted_replaced_function("Auxiliary.HasCounterListed","Card.ListsCounter")
make_deleted_replaced_function("Auxiliary.CanPlaceCounter","Card.PlacesCounter")
make_deleted_replaced_function("Auxiliary.EquipByEffectLimit","Card.EquipByEffectLimit")
make_deleted_replaced_function("Auxiliary.EquipByEffectAndLimitRegister","Card.EquipByEffectAndLimitRegister")
make_deleted_replaced_function("Auxiliary.IsMaterialListCode","Card.ListsCodeAsMaterial")
make_deleted_replaced_function("Auxiliary.IsMaterialListSetCard","Card.ListsArchetypeAsMaterial")
make_deleted_replaced_function("Auxiliary.IsArchetypeCodeListed","Card.ListsCodeWithArchetype")
make_deleted_replaced_function("Auxiliary.IsCodeListed","Card.ListsCode")
make_deleted_replaced_function("Auxiliary.IsCardTypeListed","Card.ListsCardType")
make_deleted_replaced_function("Auxiliary.HasListedSetCode","Card.ListsArchetype")
make_deleted_replaced_function("Auxiliary.IsGeminiState","Gemini.EffectStatusCondition")
make_deleted_replaced_function("Auxiliary.IsNotGeminiState","Auxiliary.NOT(Gemini.EffectStatusCondition)")
make_deleted_replaced_function("Auxiliary.GeminiNormalCondition","Gemini.NormalStatusCondition")
make_deleted_replaced_function("Auxiliary.EnableGeminiAttribute","Gemini.AddProcedure")
make_deleted_replaced_function("Auxiliary.EnableSpiritReturn","Spirit.AddProcedure")
make_deleted_replaced_function("Auxiliary.SpiritReturnReg","Spirit.SummonRegister")
make_deleted_replaced_function("Auxiliary.SpiritReturnOperation","Spirit.ReturnOperation")
make_deleted_replaced_function("Auxiliary.FilterFaceupFunction","Auxiliary.FaceupFilter")
make_deleted_replaced_function("Auxiliary.MZFilter","Card.IsInMainMZone")
make_deleted_replaced_function("Card.IsDifferentAttribute","Card.IsAttributeExcept")

--Deleted functions
make_deleted_function("Auxiliary.CallToken","Use Duel.LoadCardScript or Duel.LoadScript instead.")
make_deleted_function("Auxiliary.SpiritReturnCondition","Check Spirit.MandatoryReturnCondition and Spirit.OptionalReturnCondition for more details.")
make_deleted_function("Auxiliary.SpiritReturnTarget","Check Spirit.MandatoryReturnTarget and Spirit.OptionalReturnTarget for more details.")
`,Ye=`--add procedure to equip spells equipping by rule
function Auxiliary.AddEquipProcedure(c,p,f,eqlimit,cost,tg,op,con,prop)
	--Note: p==0 is check equip spell controler, p==1 for opponent's, PLAYER_ALL for both player's monsters
	local property=prop or 0
	--Activate
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(1068)
	e1:SetCategory(CATEGORY_EQUIP)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET+EFFECT_FLAG_CONTINUOUS_TARGET+property)
	if con then
		e1:SetCondition(con)
	end
	if cost~=nil then
		e1:SetCost(cost)
	end
	e1:SetTarget(Auxiliary.EquipTarget(tg,p,f))
	e1:SetOperation(Auxiliary.EquipOperation(op))
	c:RegisterEffect(e1)
	--Equip limit
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetCode(EFFECT_EQUIP_LIMIT)
	e2:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	if eqlimit~=nil then
		e2:SetValue(eqlimit)
	else
		e2:SetValue(Auxiliary.EquipLimit(f))
	end
	c:RegisterEffect(e2)
	return e1
end
function Auxiliary.EquipLimit(f)
	return function(e,c)
				return not f or f(c,e,e:GetHandlerPlayer())
			end
end
function Auxiliary.EquipFilter(c,p,f,e,tp)
	return (p==PLAYER_ALL or c:IsControler(p)) and c:IsFaceup() and (not f or f(c,e,tp))
end
function Auxiliary.EquipTarget(tg,p,f)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
				local player=nil
				if p==0 then
					player=tp
				elseif p==1 then
					player=1-tp
				elseif p==PLAYER_ALL or p==nil then
					player=PLAYER_ALL
				end
				if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsFaceup() and Auxiliary.EquipFilter(chkc,player,f,e,tp) end
				if chk==0 then return player~=nil and Duel.IsExistingTarget(Auxiliary.EquipFilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,nil,player,f,e,tp) end
				Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
				local g=Duel.SelectTarget(tp,Auxiliary.EquipFilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,1,nil,player,f,e,tp)
				if tg then tg(e,tp,eg,ep,ev,re,r,rp,g:GetFirst()) end
				Duel.SetOperationInfo(0,CATEGORY_EQUIP,e:GetHandler(),1,0,0)
			end
end
function Auxiliary.EquipOperation(op)
	return	function(e,tp,eg,ep,ev,re,r,rp)
				local tc=Duel.GetFirstTarget()
				if tc:IsRelateToEffect(e) and tc:IsFaceup() then
					Duel.Equip(tp,e:GetHandler(),tc)
				end
				if op then op(e,tp,eg,ep,ev,re,r,rp) end
			end
end
`,Be=`if not aux.FusionProcedure then
	aux.FusionProcedure = {}
	Fusion = aux.FusionProcedure
end
if not Fusion then
	Fusion = aux.FusionProcedure
end

local ForcedUseZone=nil
local function GetForcedZone(chkfnf)
	local zone=(chkfnf>>40)&0xff
	if zone==0 then zone=0xff end
	return zone
end

--The current reason effect that corresponds to the effect that is performing the fusion summon
Fusion.SummonEffect=nil
local function returnAndClearSummonEffect(value)
	Fusion.SummonEffect=nil
	return value
end

function Fusion.ParseMaterialTable(tab,mat)
	local named_mats={}
	local tmp_extramat_func=function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return (sub2 and c:IsHasEffect(511002961)) end
	local name_func=function(_tab) return function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return c:IsSummonCode(fc,sumtype,fc:GetControler(),table.unpack(_tab)) or (sub and c:CheckFusionSubstitute(fc)) or (sub2 and c:IsHasEffect(511002961)) end end
	local function_func=function(func) return function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return func(c,fc,sumtype,tp,sub,mg,sg,contact) end end
	local func=aux.FALSE
	for _,fmat in ipairs(tab) do
		if type(fmat)=="function" then
			func=aux.OR(func,aux.OR(function_func(fmat),tmp_extramat_func))
		else
			table.insert(named_mats,fmat)
			local addmat=true
			for index,value in ipairs(mat) do
				if value==fmat then
					addmat=false
				end
			end
			if addmat then table.insert(mat,fmat) end
		end
	end
	func=aux.AND(func,function(c) return not c:IsHasEffect(6205579) end)
	if #named_mats>0 then
		func=aux.OR(func,name_func(named_mats))
	end
	return func
end

--material_count: number of different names in material list
--material: names in material list
--Fusion monster, mixed materials
function Fusion.AddProcMix(c,sub,insf,...)
	if c:IsStatus(STATUS_COPYING_EFFECT) then return end
	local val={...}
	local fun={}
	local mat={}
	for i=1,#val do
		if type(val[i])=='function' then
			fun[i]=function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return (val[i](c,fc,sumtype,tp,sub,mg,sg,contact) or (sub2 and c:IsHasEffect(511002961))) and not c:IsHasEffect(6205579) end
		elseif type(val[i])=='table' then
			fun[i]=Fusion.ParseMaterialTable(val[i],mat)
		else
			local addmat=true
			fun[i]=function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return c:IsSummonCode(fc,sumtype,fc:GetControler(),val[i]) or (sub and c:CheckFusionSubstitute(fc)) or (sub2 and c:IsHasEffect(511002961)) end
			for index, value in ipairs(mat) do
				if value==val[i] then
					addmat=false
				end
			end
			if addmat then table.insert(mat,val[i]) end
		end
	end
	if c.material_count==nil then
		local mt=c:GetMetatable()
		if #mat>0 then
			mt.material_count=#mat
			mt.material=mat
		end
		--for cards that check number of required materials (Ultra Poly/ Ancient Gear Chaos Fusion)
		mt.min_material_count=#val
		mt.max_material_count=#val
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_FUSION_MATERIAL)
	e1:SetCondition(Fusion.ConditionMix(insf,sub,table.unpack(fun)))
	e1:SetOperation(Fusion.OperationMix(insf,sub,table.unpack(fun)))
	c:RegisterEffect(e1)
	return {e1}
end
function Fusion.ConditionMix(insf,sub,...)
	--g:Material group(nil for Instant Fusion)
	--gc:Material already used
	--chkf: check field, default:PLAYER_NONE
	local funs={...}
	return	function(e,g,gc,chkfnf,summonEff)
				local mustg=nil
				local c=e:GetHandler()
				local tp=c:GetControler()
				if g==nil then
					mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,nil,REASON_FUSION)
					return insf and #mustg==0
				end
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				local sub=not listedmats and (sub or notfusion) and not contact
				local mg=g:Filter(Fusion.ConditionFilterMix,c,c,sub,sub,contact,sumtype,matcheck,tp,table.unpack(funs))
				mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				if not mg:Includes(mustg) or mustg:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype) then return returnAndClearSummonEffect(false) end
				if gc then
					if gc:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype)
						or gc:IsExists(aux.NOT(Fusion.ConditionFilterMix),1,nil,c,sub,sub,contact,sumtype,matcheck,tp,table.unpack(funs)) then
						return returnAndClearSummonEffect(false)
					end
					mustg:Merge(gc)
				end
				local sg=Group.CreateGroup()
				mg:Merge(mustg)
				return returnAndClearSummonEffect(mg:IsExists(Fusion.SelectMix,1,nil,tp,mg,sg,mustg,c,sub,sub,contact,sumtype,chkf,table.unpack(funs)))
			end
end
function Fusion.OperationMix(insf,sub,...)
	local funs={...}
	return	function(e,tp,eg,ep,ev,re,r,rp,gc,chkfnf,summonEff)
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local c=e:GetHandler()
				local tp=c:GetControler()
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local cancelable=(chkfnf&(FUSPROC_CONTACTFUS|FUSPROC_CANCELABLE))~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				local sub=not listedmats and (sub or notfusion) and not contact
				local mg=eg:Filter(Fusion.ConditionFilterMix,c,c,sub,sub,contact,sumtype,matcheck,tp,table.unpack(funs))
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,eg,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				local sg=Group.CreateGroup()
				if gc then
					mustg:Merge(gc)
				end
				for tc in aux.Next(mustg) do
					sg:AddCard(tc)
					if not contact and tc:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
						local eff={gc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
						for i=1,#eff do
							local f=eff[i]:GetValue()
							mg:Match(Auxiliary.HarmonizingMagFilter,tc,eff[i],f)
						end
					end
				end
				local p=tp
				local sfhchk=false
				if not contact and Duel.IsPlayerAffectedByEffect(tp,511004008) and Duel.SelectYesNo(1-tp,65) then
					p=1-tp
					Duel.ConfirmCards(1-tp,mg)
					if mg:IsExists(Card.IsLocation,1,nil,LOCATION_HAND) then sfhchk=true end
				end
				while #sg<#funs do
					Duel.Hint(HINT_SELECTMSG,p,HINTMSG_FMATERIAL)
					local tc=Group.SelectUnselect(mg:Filter(Fusion.SelectMix,sg,tp,mg,sg,mustg:Filter(aux.TRUE,sg),c,sub,sub,contact,sumtype,chkf,table.unpack(funs)),sg,p,false,cancelable and #sg==0,#funs,#funs)
					if not tc then break end
					if #mustg==0 or not mustg:IsContains(tc) then
						if not sg:IsContains(tc) then
							sg:AddCard(tc)
						else
							sg:RemoveCard(tc)
						end
					end
				end
				if sfhchk then Duel.ShuffleHand(tp) end
				Duel.SetFusionMaterial(sg)
				Fusion.SummonEffect=nil
			end
end
function Fusion.ConditionFilterMix(c,fc,sub,sub2,contact,sumtype,matcheck,tp,...)
	if matcheck~=0 and not matcheck(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) then return false end
	if not c:IsCanBeFusionMaterial(fc,sumtype) then return false end
	for i,f in ipairs({...}) do
		if f(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) then return true end
	end
	return false
end
function Fusion.CheckMix(c,mg,sg,fc,sub,sub2,contact,sumtype,tp,fun1,fun2,...)
	if fun2 then
		sg:AddCard(c)
		local res=false
		if fun1(c,fc,false,sub2,mg,sg,tp,contact,sumtype) then
			res=mg:IsExists(Fusion.CheckMix,1,sg,mg,sg,fc,sub,sub2,contact,sumtype,tp,fun2,...)
		elseif sub and fun1(c,fc,true,sub2,mg,sg,tp,contact,sumtype) then
			res=mg:IsExists(Fusion.CheckMix,1,sg,mg,sg,fc,false,sub2,contact,sumtype,tp,fun2,...)
		end
		sg:RemoveCard(c)
		return res
	else
		return fun1(c,fc,sub,sub2,mg,sg,tp,contact,sumtype)
	end
end
Fusion.CheckExact=nil
Fusion.CheckMin=nil
Fusion.CheckMax=nil
Fusion.CheckAdditional=nil
--if sg1 is subset of sg2 then not Fusion.CheckAdditional(tp,sg1,fc) -> not Fusion.CheckAdditional(tp,sg2,fc)
function Fusion.CheckMixGoal(tp,sg,fc,sub,sub2,contact,sumtype,chkf,...)
	local g=Group.CreateGroup()
	return sg:IsExists(Fusion.CheckMix,1,nil,sg,g,fc,sub,sub2,contact,sumtype,tp,...) and
		(chkf==PLAYER_NONE or (fc:IsLocation(LOCATION_EXTRA) and Duel.GetLocationCountFromEx(chkf,tp,sg,fc,ForcedUseZone) or Duel.GetMZoneCount(chkf,sg,tp))>0)
		and (not Fusion.CheckAdditional or Fusion.CheckAdditional(tp,sg,fc,sumtype,tp))
end
function Fusion.SelectMix(c,tp,mg,sg,mustg,fc,sub,sub2,contact,sumtype,chkf,...)
	local res
	local totalcount=#{...}
	local mustgcount=#mustg
	if mustgcount>totalcount then return false end
	if (Fusion.CheckExact and (Fusion.CheckExact~=totalcount or mustgcount>Fusion.CheckExact)) then return false end
	if (Fusion.CheckMax and (Fusion.CheckMax<totalcount or mustgcount>Fusion.CheckMax)) then return false end
	if (Fusion.CheckMin and Fusion.CheckMin>totalcount) then return false end
	-- local rg=Group.CreateGroup()
	local mg2=mg:Clone()
	--c has the fusion limit
	if not contact and c:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
		local eff={c:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
		for i,f in ipairs(eff) do
			if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then
				return false
			end
			local sg2=mg2:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
			-- rg:Merge(sg2)
			mg2:Sub(sg2)
			if mustgcount>0 and not mg2:Includes(mustg) then
				return false
			end
		end
	end
	--A card in the selected group has the fusion lmit
	if not contact then
		local g2=sg:Filter(Card.IsHasEffect,nil,EFFECT_FUSION_MAT_RESTRICTION)
		for tc in aux.Next(g2) do
			local eff={tc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
			for i,f in ipairs(eff) do
				if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then
					return false
				end
			end
		end
	end
	-- mg2:Sub(rg)
	sg:AddCard(c)
	if #sg<totalcount then
		res=mg2:IsExists(Fusion.SelectMix,1,sg,tp,mg2,sg,mustg-sg,fc,sub,sub2,contact,sumtype,chkf,...)
	else
		res=Fusion.CheckMixGoal(tp,sg,fc,sub,sub2,contact,sumtype,chkf,...)
		--This is the end of the recursion
		res=res and sg:Includes(mustg)
	end
	sg:RemoveCard(c)
	-- mg2:Merge(rg)
	return res
end
--Fusion monster, mixed material * minc to maxc + material + ...
function Fusion.AddProcMixRep(c,sub,insf,fun1,minc,maxc,...)
	if c:IsStatus(STATUS_COPYING_EFFECT) then return end
	local val={fun1,...}
	local fun={}
	local mat={}
	for i=1,#val do
		if type(val[i])=='function' then
			fun[i]=function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return (val[i](c,fc,sumtype,tp,sub,mg,sg,contact) or (sub2 and c:IsHasEffect(511002961))) and not c:IsHasEffect(6205579) end
		elseif type(val[i])=='table' then
			fun[i]=Fusion.ParseMaterialTable(val[i],mat)
		else
			local addmat=true
			fun[i]=function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return c:IsSummonCode(fc,sumtype,fc:GetControler(),val[i]) or (sub and c:CheckFusionSubstitute(fc)) or (sub2 and c:IsHasEffect(511002961)) end
			for index, value in ipairs(mat) do
				if value==val[i] then
					addmat=false
				end
			end
			if addmat then table.insert(mat,val[i]) end
		end
	end
	if c.material_count==nil then
		local mt=c:GetMetatable()
		if #mat>0 then
			mt.material_count=#mat
			mt.material=mat
		end
		mt.min_material_count=minc+#{...}
		mt.max_material_count=maxc+#{...}
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_FUSION_MATERIAL)
	e1:SetCondition(Fusion.ConditionMixRep(insf,sub,fun[1],minc,maxc,table.unpack(fun,2)))
	e1:SetOperation(Fusion.OperationMixRep(insf,sub,fun[1],minc,maxc,table.unpack(fun,2)))
	c:RegisterEffect(e1)
	return {e1}
end
function Fusion.ConditionMixRep(insf,sub,fun1,minc,maxc,...)
	local funs={...}
	return	function(e,g,gc,chkfnf,summonEff)
				local mustg=nil
				local c=e:GetHandler()
				local tp=c:GetControler()
				if g==nil then
					if not insf then return false end
					return #(Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,nil,REASON_FUSION))==0
				end
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				mustg=Auxiliary.GetMustBeMaterialGroup(tp,eg,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				local sub=not listedmats and (sub or notfusion) and not contact
				local mg=g:Filter(Fusion.ConditionFilterMix,c,c,sub,sub,contact,sumtype,matcheck,tp,fun1,table.unpack(funs))
				if not mg:Includes(mustg) or mustg:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype) then return returnAndClearSummonEffect(false) end
				if gc then
					if gc:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype)
						or gc:IsExists(aux.NOT(Fusion.ConditionFilterMix),1,nil,c,sub,sub,contact,sumtype,matcheck,tp,fun1,table.unpack(funs)) then
						return returnAndClearSummonEffect(false)
					end
					mustg:Merge(gc)
				end
				local sg=Group.CreateGroup()
				mg:Merge(mustg)
				return returnAndClearSummonEffect(mg:IsExists(Fusion.SelectMixRep,1,nil,tp,mg,sg,mustg,c,sub,sub,contact,sumtype,chkf,fun1,minc,maxc,table.unpack(funs)))
			end
end
function Fusion.OperationMixRep(insf,sub,fun1,minc,maxc,...)
	local funs={...}
	return	function(e,tp,eg,ep,ev,re,r,rp,gc,chkfnf,summonEff)
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local c=e:GetHandler()
				local tp=c:GetControler()
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local cancelable=(chkfnf&(FUSPROC_CONTACTFUS|FUSPROC_CANCELABLE))~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				local sub=not listedmats and (sub or notfusion) and not contact
				local sg=Group.CreateGroup()
				local mg=eg:Filter(Fusion.ConditionFilterMix,c,c,sub,sub,contact,sumtype,matcheck,tp,fun1,table.unpack(funs))
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,eg,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				if not mg:Includes(mustg) or mustg:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype) then return returnAndClearSummonEffect(false) end
				if gc then
					mustg:Merge(gc)
				end
				sg:Merge(mustg)
				local p=tp
				local sfhchk=false
				if not contact and Duel.IsPlayerAffectedByEffect(tp,511004008) and Duel.SelectYesNo(1-tp,65) then
					p=1-tp
					Duel.ConfirmCards(1-tp,mg)
					if mg:IsExists(Card.IsLocation,1,nil,LOCATION_HAND) then sfhchk=true end
				end
				while #sg<maxc+#funs do
					local cg=mg:Filter(Fusion.SelectMixRep,sg,tp,mg,sg,mustg,c,sub,sub,contact,sumtype,chkf,fun1,minc,maxc,table.unpack(funs))
					if #cg==0 then break end
					local finish=Fusion.CheckMixRepGoal(tp,sg,mustg,c,sub,sub,contact,sumtype,chkf,fun1,minc,maxc,table.unpack(funs)) and not Fusion.CheckExact and not (Fusion.CheckMin and #sg<Fusion.CheckMin)
					local cancel=(cancelable and #sg==0)
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_FMATERIAL)
					local tc=Group.SelectUnselect(cg,sg,p,finish,cancel)
					if not tc then break end
					if #mustg==0 or not mustg:IsContains(tc) then
						if not sg:IsContains(tc) then
							sg:AddCard(tc)
						else
							sg:RemoveCard(tc)
						end
					end
				end
				if sfhchk then Duel.ShuffleHand(tp) end
				Duel.SetFusionMaterial(sg)
				Fusion.SummonEffect=nil
			end
end
function Fusion.CheckMixRep(sg,fun2Materials,fc,sub,sub2,contact,sumtype,chkf,tp,fun1,minc,maxc,fun2,...)
	if fun2 then
		return sg:IsExists(Fusion.CheckMixRepFilter,1,fun2Materials,sg,fun2Materials,fc,sub,sub2,contact,sumtype,chkf,tp,fun1,minc,maxc,fun2,...)
	else
		local totalMaterials=sg+fun2Materials
		local ct1=sg:FilterCount(fun1,fun2Materials,fc,sub,sub2,totalMaterials,totalMaterials,tp,contact,sumtype)
		local ct2=sg:FilterCount(fun1,fun2Materials,fc,false,sub2,totalMaterials,totalMaterials,tp,contact,sumtype)
		return ct1==#sg-#fun2Materials and ct1-ct2<=1
	end
end
function Fusion.CheckMixRepFilter(c,sg,g,fc,sub,sub2,contact,sumtype,chkf,tp,fun1,minc,maxc,fun2,...)
	if fun2(c,fc,sub,sub2,sg,(g+c),tp,contact,sumtype) then
		g:AddCard(c)
		local sub=sub and fun2(c,fc,false,sub2,sg,g,tp,contact,sumtype)
		local res=Fusion.CheckMixRep(sg,g,fc,sub,sub2,contact,sumtype,chkf,tp,fun1,minc,maxc,...)
		g:RemoveCard(c)
		return res
	end
	return false
end
function Fusion.CheckMixRepGoal(tp,sg,mustg,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	if #sg<minc+#{...} or #sg>maxc+#{...} then return false end
	local g=Group.CreateGroup()
	return Fusion.CheckMixRep(sg,g,fc,sub,sub2,contact,sumtype,chkf,tp,fun1,minc,maxc,...) and (chkf==PLAYER_NONE or Duel.GetLocationCountFromEx(chkf,tp,sg,fc,ForcedUseZone)>0)
		and (not Fusion.CheckAdditional or Fusion.CheckAdditional(tp,sg,fc,sumtype,tp))
end
function Fusion.CheckMixRepTemplate(c,cond,tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	for i,f in ipairs({...}) do
		if f(c,fc,sub,sub2,mg,(g+c),tp,contact,sumtype) then
			g:AddCard(c)
			local sub=sub and f(c,fc,false,sub2,mg,g,tp,contact,sumtype)
			local t={...}
			table.remove(t,i)
			local res=cond(tp,mg,sg,mustg-c,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,table.unpack(t))
			g:RemoveCard(c)
			if res then return true end
		end
	end
	if maxc>0 then
		if fun1(c,fc,sub,sub2,mg,(g+c),tp,contact,sumtype) then
			g:AddCard(c)
			local sub=sub and fun1(c,fc,false,sub2,mg,g,tp,contact,sumtype)
			local res=cond(tp,mg,sg,mustg-c,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc-1,maxc-1,...)
			g:RemoveCard(c)
			if res then return true end
		end
	end
	return false
end
function Fusion.CheckMixRepSelectedCond(tp,mg,sg,mustg,g,...)
	if #g<#sg then
		return sg:IsExists(Fusion.CheckMixRepSelected,1,g,tp,mg,sg,mustg,g,...)
	else
		return Fusion.CheckSelectMixRep(tp,mg,sg,mustg,g,...)
	end
end
function Fusion.CheckMixRepSelected(c,...)
	return Fusion.CheckMixRepTemplate(c,Fusion.CheckMixRepSelectedCond,...)
end
function Fusion.CheckSelectMixRep(tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	if Fusion.CheckAdditional and not Fusion.CheckAdditional(tp,g,fc,sumtype,tp) then return false end
	if chkf==PLAYER_NONE or Duel.GetLocationCountFromEx(chkf,tp,g,fc,ForcedUseZone)>0 then
		if minc<=0 and #{...}==0 and g:Includes(mustg) then return true end
		return mg:IsExists(Fusion.CheckSelectMixRepAll,1,g,tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	else
		return mg:IsExists(Fusion.CheckSelectMixRepM,1,g,tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	end
end
function Fusion.CheckSelectMixRepAll(c,tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,fun2,...)
	if fun2 then
		if fun2(c,fc,sub,sub2,mg,(g+c),tp,contact,sumtype) then
			g:AddCard(c)
			local sub=sub and fun2(c,fc,false,sub2,mg,g,tp,contact,sumtype)
			local res=Fusion.CheckSelectMixRep(tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
			g:RemoveCard(c)
			return res
		end
	elseif maxc>0 and fun1(c,fc,sub,sub2,mg,(g+c),tp,contact,sumtype) then
		g:AddCard(c)
		local sub=sub and fun1(c,fc,false,sub2,mg,g,tp,contact,sumtype)
		local res=Fusion.CheckSelectMixRep(tp,mg,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc-1,maxc-1)
		g:RemoveCard(c)
		return res
	end
	return false
end
function Fusion.CheckSelectMixRepM(c,tp,...)
	return c:IsControler(tp) and c:IsLocation(LOCATION_MZONE)
		and Fusion.CheckMixRepTemplate(c,Fusion.CheckSelectMixRep,tp,...)
end
function Fusion.SelectMixRep(c,tp,mg,sg,mustg,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	local mg2=mg:Clone()
	local totalcount=#{...}
	local mustgcount=#mustg
	-- local rg=Group.CreateGroup()
	if Fusion.CheckExact then
		if Fusion.CheckExact<(minc+totalcount) or mustgcount>Fusion.CheckExact then return false end
		maxc=Fusion.CheckExact-totalcount
		minc=Fusion.CheckExact-totalcount
	end
	if Fusion.CheckMax then
		if Fusion.CheckMax<(minc+totalcount) or mustgcount>Fusion.CheckMax then return false end
		maxc=math.min(maxc,Fusion.CheckMax-totalcount)
	end
	if Fusion.CheckMin then
		if Fusion.CheckMin>(maxc+totalcount) then return false end
		minc=math.max(minc,Fusion.CheckMin-totalcount)
	end
	--c has the fusion limit
	if not contact and c:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
		local eff={c:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
		for i,f in ipairs(eff) do
			if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then
				-- mg:Merge(rg)
				return false
			end
			local sg2=mg2:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
			-- rg:Merge(sg2)
			mg2:Sub(sg2)
			if mustgcount>0 and not mg2:Includes(mustg) then
				return false
			end
		end
	end
	--A card in the selected group has the fusion lmit
	if not contact then
		local g2=sg:Filter(Card.IsHasEffect,nil,EFFECT_FUSION_MAT_RESTRICTION)
		for tc in aux.Next(g2) do
			local eff={tc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
			for i,f in ipairs(eff) do
				if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then
					-- mg:Merge(rg)
					return false
				end
			end
		end
	end
	sg:AddCard(c)
	local res=false
	if Fusion.CheckAdditional and not Fusion.CheckAdditional(tp,sg,fc,sumtype,tp) then
		res=false
	elseif Fusion.CheckMixRepGoal(tp,sg,mustg,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...) then
		res=true
	else
		local g=Group.CreateGroup()
		res=sg:IsExists(Fusion.CheckMixRepSelected,1,nil,tp,mg2,sg,mustg,g,fc,sub,sub2,contact,sumtype,chkf,fun1,minc,maxc,...)
	end
	sg:RemoveCard(c)
	-- mg:Merge(rg)
	return res
end


function Fusion.AddProcMixRepUnfix(c,sub,insf,...)
	if c:IsStatus(STATUS_COPYING_EFFECT) then return end
	local val={...}
	local fun={}
	local mat={}
	local minc=0
	local maxc=0
	for i=1,#val do
		local f=val[i]
		if type(f[1])=='function' then
			fun[i]={function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype)
			return (f[1](c,fc,sumtype,tp,sub,mg,sg,contact) or (sub2 and c:IsHasEffect(511002961))) and not c:IsHasEffect(6205579) end,f[2], f[3]}
		elseif type(f[1])=='table' then
			fun[i]={Fusion.ParseMaterialTable(f[1],mat),f[2],f[3]}
		else
			local addmat=true
			fun[i]={function(c,fc,sub,sub2,mg,sg,tp,contact,sumtype) return c:IsSummonCode(fc,sumtype,fc:GetControler(),f[1]) or (sub and c:CheckFusionSubstitute(fc)) or (sub2 and c:IsHasEffect(511002961)) end,f[2], f[3]}
			for index, value in ipairs(mat) do
				if value==f[1] then
					addmat=false
				end
			end
			if addmat then table.insert(mat,f[1]) end
		end
		minc=minc+f[2]
		maxc=maxc+f[3]
	end
	if c.material_count==nil then
		local mt=c:GetMetatable()
		if #mat>0 then
			mt.material_count=#mat
			mt.material=mat
		end
		mt.min_material_count=#{...}
		mt.max_material_count=#{...}
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_FUSION_MATERIAL)
	e1:SetCondition(Fusion.ConditionMixRepUnfix(insf,sub,minc,maxc,table.unpack(fun)))
	e1:SetOperation(Fusion.OperationMixRepUnfix(insf,sub,minc,maxc,table.unpack(fun)))
	c:RegisterEffect(e1)
end
function Fusion.ConditionMixRepUnfix(insf,sub,minc,maxc,...)
	--g:Material group(nil for Instant Fusion)
	--gc:Material already used
	--chkf: check field, default:PLAYER_NONE
	local funs={...}
	return	function(e,g,gc,chkfnf,summonEff)
				local mustg=nil
				if g==nil then
					mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,nil,REASON_FUSION)
					return insf and #mustg==0
				end
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local c=e:GetHandler()
				local tp=c:GetControler()
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				local sub=not listedmats and (sub or notfusion) and not contact
				local mg=g:Filter(Fusion.ConditionFilterMixRepUnfix,c,c,sub,sub,contact,sumtype,tp,table.unpack(funs))
				mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				if not mg:Includes(mustg) or mustg:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype) then return returnAndClearSummonEffect(false) end
				if gc then
					if gc:IsExists(aux.NOT(Card.IsCanBeFusionMaterial),1,nil,c,sumtype) then return returnAndClearSummonEffect(false) end
					mustg:Merge(gc)
				end
				local sg=Group.CreateGroup()
				mg:Merge(mustg)
				return returnAndClearSummonEffect(mg:IsExists(Fusion.SelectMixRepUnfix,1,nil,tp,mg,sg,mustg,c,sub,sub,minc,maxc,chkf,table.unpack(funs)))
			end
end
function Fusion.OperationMixRepUnfix(insf,sub,minc,maxc,...)
	local funs={...}
	return	function(e,tp,eg,ep,ev,re,r,rp,gc,chkfnf,summonEff)
				Fusion.SummonEffect=summonEff
				local chkf=chkfnf&0xff
				ForcedUseZone=GetForcedZone(chkfnf)
				local c=e:GetHandler()
				local tp=c:GetControler()
				local notfusion=(chkfnf&FUSPROC_NOTFUSION)~=0
				local contact=(chkfnf&FUSPROC_CONTACTFUS)~=0
				local cancelable=(chkfnf&(FUSPROC_CONTACTFUS|FUSPROC_CANCELABLE))~=0
				local listedmats=(chkfnf&FUSPROC_LISTEDMATS)~=0
				local sumtype=SUMMON_TYPE_FUSION|MATERIAL_FUSION
				if listedmats then
					sumtype=0
				elseif contact or notfusion then
					sumtype=MATERIAL_FUSION
				end
				local matcheck=e:GetValue()
				local sub=not listedmats and (sub or notfusion) and not contact
				local mg=eg:Filter(Fusion.ConditionFilterMixRepUnfix,c,c,sub,sub,contact,sumtype,tp,table.unpack(funs))
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,eg,tp,c,mg,REASON_FUSION)
				if contact then mustg:Clear() end
				local sg=Group.CreateGroup()
				if gc then
					mustg:Merge(gc)
				end
				for tc in aux.Next(mustg) do
					sg:AddCard(tc)
					if not contact and tc:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
						local eff={gc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
						for i=1,#eff do
							local f=eff[i]:GetValue()
							mg:Match(aux.NOT(Auxiliary.HarmonizingMagFilter),tc,eff[i],f)
						end
					end
				end
				local p=tp
				local sfhchk=false
				if not contact and Duel.IsPlayerAffectedByEffect(tp,511004008) and Duel.SelectYesNo(1-tp,65) then
					p=1-tp
					Duel.ConfirmCards(1-tp,mg)
					if mg:IsExists(Card.IsLocation,1,nil,LOCATION_HAND) then sfhchk=true end
				end
				while #sg<maxc do
					Duel.Hint(HINT_SELECTMSG,p,HINTMSG_FMATERIAL)
					local cg=mg:Filter(Fusion.SelectMixRepUnfix,sg,tp,mg,sg,mustg:Filter(aux.TRUE,sg),c,sub,sub,minc,maxc,chkf,table.unpack(funs))
					if #cg==0 then break end
					local finish=(sg:IsExists(Fusion.CheckMixRepUnfixSelected,1,nil,tp,sg,sg,mustg,Group.CreateGroup(),c,sub,sub2,chkf,minc,maxc,table.unpack(funs))) and not Fusion.CheckExact
					local cancel=(cancelable and #sg==0) and not Fusion.CheckExact
					local tc=Group.SelectUnselect(cg,sg,p,finish,cancel,minc,maxc)
					if not tc then break end
					if #mustg==0 or not mustg:IsContains(tc) then
						if not sg:IsContains(tc) then
							sg:AddCard(tc)
						else
							sg:RemoveCard(tc)
						end
					end
				end
				if sfhchk then Duel.ShuffleHand(tp) end
				Duel.SetFusionMaterial(sg)
				Fusion.SummonEffect=nil
			end
end
function Fusion.ConditionFilterMixRepUnfix(c,fc,sub,sub,contact,sumtype,tp,...)
	if not c:IsCanBeFusionMaterial(fc,sumtype) then return false end
	for i,f in ipairs({...}) do
		if f[1](c,fc,sub,sub2,mg,sg,tp) then return true end
	end
	return false
end
function Fusion.CheckMixRepUnfixTemplate(c,cond,tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	if maxc==0 then return false end
	for i,f in ipairs({...}) do
		if f[1](c,fc,sub,sub2,mg,sg,tp) then
			g:AddCard(c)
			local sub=sub and f[1](c,fc,false,sub2,mg,sg,tp)
			local t={...}
			local min=f[2]-1
			local max=f[3]-1
			if max>0 then
				t[i]={f[1],min,max}
			else
				table.remove(t,i)
			end
			local mina=minc
			if min>=0 then
				mina=mina-1
			end
			local res=cond(tp,mg,sg,mustg,g,fc,sub,sub2,chkf,mina,maxc-1,table.unpack(t))
			if not res and min<1 then
				if max<1 then
					table.remove(t,i)
				end
				res=cond(tp,mg,sg,mustg,g,fc,sub,sub2,chkf,mina,maxc-1,table.unpack(t))
			end
			g:RemoveCard(c)
			if res then return true end
		end
	end
	return false
end
function Fusion.CheckMixRepUnfixSelectedCond(tp,mg,sg,mustg,g,...)
	if #g<#sg then
		return sg:IsExists(Fusion.CheckMixRepUnfixSelected,1,g,tp,mg,sg,mustg,g,...)
	else
		return Fusion.CheckSelectMixRepUnfix(tp,mg,sg,mustg,g,...)
	end
end
function Fusion.CheckMixRepUnfixSelected(c,...)
	return Fusion.CheckMixRepUnfixTemplate(c,Fusion.CheckMixRepUnfixSelectedCond,...)
end
function Fusion.CheckSelectMixRepUnfix(tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	if Fusion.CheckAdditional and not Fusion.CheckAdditional(tp,g,fc,sumtype,tp) then return false end
	if chkf==PLAYER_NONE or Duel.GetLocationCountFromEx(chkf,tp,g,fc,ForcedUseZone)>0 then
		if minc<=0 and g:Includes(mustg) then return true end
		return mg:IsExists(Fusion.CheckSelectMixRepUnfixAll,1,g,tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	else
		return mg:IsExists(Fusion.CheckSelectMixRepUnfixM,1,g,tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	end
end
function Fusion.CheckSelectMixRepUnfixAll(c,tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	if maxc==0 then return false end
	--Second layer check for harmonizing magician, checking teh possible selected group for the fusion summon
	local mg2=mg:Clone()
	if not contact then
		if c:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
			local eff={c:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
			for _,fun in ipairs(eff) do
				if (sg+g):IsExists(Auxiliary.HarmonizingMagFilter,1,c,fun,fun:GetValue()) then
					return false
				end
				local sg2=mg2:Filter(Auxiliary.HarmonizingMagFilter,nil,fun,fun:GetValue())
				mg2:Sub(sg2)
			end
		end
		local g2=(sg+g):Filter(Card.IsHasEffect,nil,EFFECT_FUSION_MAT_RESTRICTION)
		for tc in aux.Next(g2) do
			local eff={tc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
			for _,fun in ipairs(eff) do
				if Auxiliary.HarmonizingMagFilter(c,fun,fun:GetValue()) then
					return false
				end
			end
		end
	end
	for i,f in ipairs({...}) do
		if f[1](c,fc,sub,sub2,mg2,sg,tp) then
			g:AddCard(c)
			local sub=sub and f[1](c,fc,false,sub2,mg2,sg,tp)
			local t={...}
			local min=f[2]-1
			local max=f[3]-1
			if max>0 then
				t[i]={f[1],min,max}
			else
				table.remove(t,i)
			end
			local mina=minc
			if min>=0 then
				mina=mina-1
			end
			local res=Fusion.CheckSelectMixRepUnfix(tp,mg2,sg,mustg,g,fc,sub,sub2,chkf,mina,maxc-1,table.unpack(t))
			if not res and min<1 then
				if max<1 then
					table.remove(t,i)
				end
				res=Fusion.CheckSelectMixRepUnfix(tp,mg2,sg,mustg,g,fc,sub,sub2,chkf,mina,maxc-1,table.unpack(t))
			end
			g:RemoveCard(c)
			if res then return true end
		end
	end
	return false
end
function Fusion.CheckSelectMixRepUnfixM(c,tp,...)
	return c:IsControler(tp) and c:IsLocation(LOCATION_MZONE)
		and Fusion.CheckMixRepUnfixTemplate(c,Fusion.CheckSelectMixRepUnfix,tp,...)
end
function Fusion.SelectMixRepUnfix(c,tp,mg,sg,mustg,fc,sub,sub2,minc,maxc,chkf,...)
	local rg=Group.CreateGroup()
	if Fusion.CheckExact then
		if Fusion.CheckExact<minc or #mustg>Fusion.CheckExact then return false end
		maxc=Fusion.CheckExact
		minc=Fusion.CheckExact
	end
	--First layer check for harmonizing magician, checking only the selected group given when the function is called
	--c has the fusion limit
	if c:IsHasEffect(EFFECT_FUSION_MAT_RESTRICTION) then
		local eff={c:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
		for i,f in ipairs(eff) do
			if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then
				mg:Merge(rg)
				return false
			end
			local sg2=mg:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
			rg:Merge(sg2)
			mg:Sub(sg2)
		end
	end
	--A card in the selected group has the fusion lmit
	local g2=sg:Filter(Card.IsHasEffect,nil,EFFECT_FUSION_MAT_RESTRICTION)
	for tc in aux.Next(g2) do
		local eff={tc:GetCardEffect(EFFECT_FUSION_MAT_RESTRICTION)}
		for i,f in ipairs(eff) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then
				mg:Merge(rg)
				return false
			end
		end
	end
	sg:AddCard(c)
	local res=false
	if Fusion.CheckAdditional and not Fusion.CheckAdditional(tp,sg,fc,sumtype,tp) then
		res=false
	else
		local g=Group.CreateGroup()
		res=sg:IsExists(Fusion.CheckMixRepUnfixSelected,1,nil,tp,mg,sg,mustg,g,fc,sub,sub2,chkf,minc,maxc,...)
	end
	sg:RemoveCard(c)
	mg:Merge(rg)
	return res
end

Fusion.CreateContactProc = aux.FunctionWithNamedArgs(
function(c,group,op,sumcon,condition,sumtype,desc,cannotBeLizard,summonToPlayer,summonToZones)
	if c:IsStatus(STATUS_COPYING_EFFECT) then return nil end
	local mt=c.__index
	local t={}
	if mt.contactfus then
		t=mt.contactfus
	end
	t[c]=true
	mt.contactfus=t
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	if not desc then
		e1:SetDescription(2)
	else
		e1:SetDescription(desc)
	end
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	local effectFlag=EFFECT_FLAG_UNCOPYABLE
	e1:SetRange(LOCATION_EXTRA)
	if summonToPlayer then
		e1:SetTargetRange(POS_FACEUP,summonToPlayer)
		effectFlag=effectFlag|EFFECT_FLAG_SPSUM_PARAM
	end
	e1:SetProperty(effectFlag)
	if summonToZones then
		sumtype=sumtype or 0
		e1:SetValue(function(e,c)
			return sumtype,summonToZones,true
		end)
	elseif sumtype then
		e1:SetValue(sumtype)
	end
	e1:SetCondition(Fusion.ContactCon(group,condition,summonToPlayer,summonToZones))
	e1:SetTarget(Fusion.ContactTg(group,summonToPlayer,summonToZones))
	e1:SetOperation(Fusion.ContactOp(op))
	local e2=nil
	if sumcon then
		--spsummon condition
		e2=Effect.CreateEffect(c)
		e2:SetType(EFFECT_TYPE_SINGLE)
		e2:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
		e2:SetCode(EFFECT_SPSUMMON_CONDITION)
		if type(sumcon)=='function' then
			e2:SetValue(sumcon)
		end
	end
	--lizard check
	if cannotBeLizard~=false then
		Auxiliary.addLizardCheck(c)
	end
	return e1,e2
end,"handler","materialFilter","materialOperation","sumcon","condition","sumtype","desc","cannotBeLizard","summonToPlayer","summonToZones")

function Fusion.AddContactProc(c,...)
	local tab=type(c)=="table"
	local e1,e2=Fusion.CreateContactProc(tab and c or c,...)
	c=(tab and c["handler"] or c)
	if e1 then c:RegisterEffect(e1) end
	if e2 then c:RegisterEffect(e2) end
end
function Fusion.ContactCon(f,fcon,summonToPlayer,summonToZones)
	return function(e,c)
		if c==nil then return true end
		local m=f(e:GetHandlerPlayer())
		local chkp=summonToPlayer==1 and (1-c:GetControler()) or c:GetControler()
		local chkf=chkp|FUSPROC_CONTACTFUS|((summonToZones and summonToZones or 0)<<40)
		local res=c:IsFacedown() and c:CheckFusionMaterial(m,nil,chkf) and (not fcon or fcon(e:GetHandlerPlayer()))
		return res
	end
end
function Fusion.ContactTg(f,summonToPlayer,summonToZones)
	return function(e,tp,eg,ep,ev,re,r,rp)
		local m=f(tp)
		local chkp=summonToPlayer==1 and (1-tp) or tp
		local chkf=chkp|FUSPROC_CONTACTFUS|((summonToZones and summonToZones or 0)<<40)
		local sg=Duel.SelectFusionMaterial(tp,e:GetHandler(),m,nil,chkf)
		if #sg>0 then
			e:SetLabelObject(sg)
			return true
		else return false end
	end
end
function Fusion.ContactOp(f)
	return function(e,tp,eg,ep,ev,re,r,rp,c)
		local g=e:GetLabelObject()
		c:SetMaterial(g)
		f(g,tp,c)
	end
end
--Fusion monster, name + name
function Fusion.AddProcCode2(c,code1,code2,sub,insf)
	return Fusion.AddProcMix(c,sub,insf,code1,code2)
end
--Fusion monster, name + name + name
function Fusion.AddProcCode3(c,code1,code2,code3,sub,insf)
	return Fusion.AddProcMix(c,sub,insf,code1,code2,code3)
end
--Fusion monster, name + name + name + name
function Fusion.AddProcCode4(c,code1,code2,code3,code4,sub,insf)
	return Fusion.AddProcMix(c,sub,insf,code1,code2,code3,code4)
end
--Fusion monster, name * n
function Fusion.AddProcCodeRep(c,code1,cc,sub,insf)
	local code={}
	for i=1,cc do
		code[i]=code1
	end
	return Fusion.AddProcMix(c,sub,insf,table.unpack(code))
end
--Fusion monster, name * minc to maxc
function Fusion.AddProcCodeRep2(c,code1,minc,maxc,sub,insf)
	return Fusion.AddProcMixRep(c,sub,insf,code1,minc,maxc)
end
--Fusion monster, name + condition * n
function Fusion.AddProcCodeFun(c,code1,f,cc,sub,insf)
	local fun={}
	for i=1,cc do
		fun[i]=f
	end
	return Fusion.AddProcMix(c,sub,insf,code1,table.unpack(fun))
end
--Fusion monster, condition + condition
function Fusion.AddProcFun2(c,f1,f2,insf)
	return Fusion.AddProcMix(c,false,insf,f1,f2)
end
--Fusion monster, condition * n
function Fusion.AddProcFunRep(c,f,cc,insf)
	local fun={}
	for i=1,cc do
		fun[i]=f
	end
	return Fusion.AddProcMix(c,false,insf,table.unpack(fun))
end
--Fusion monster, condition * minc to maxc
function Fusion.AddProcFunRep2(c,f,minc,maxc,insf)
	return Fusion.AddProcMixRep(c,false,insf,f,minc,maxc)
end
--Fusion monster, condition1 + condition2 * n
function Fusion.AddProcFunFun(c,f1,f2,cc,insf)
	local fun={}
	for i=1,cc do
		fun[i]=f2
	end
	return Fusion.AddProcMix(c,false,insf,f1,table.unpack(fun))
end
--Fusion monster, condition1 + condition2 * minc to maxc
function Fusion.AddProcFunFunRep(c,f1,f2,minc,maxc,insf)
	return Fusion.AddProcMixRep(c,false,insf,f2,minc,maxc,f1)
end
--Fusion monster, name + condition * minc to maxc
function Fusion.AddProcCodeFunRep(c,code1,f,minc,maxc,sub,insf)
	return Fusion.AddProcMixRep(c,sub,insf,f,minc,maxc,code1)
end
--Fusion monster, name + name + condition * minc to maxc
function Fusion.AddProcCode2FunRep(c,code1,code2,f,minc,maxc,sub,insf)
	return Fusion.AddProcMixRep(c,sub,insf,f,minc,maxc,code1,code2)
end
--Fusion monster, any number of name/condition * n - fixed
function Fusion.AddProcMixN(c,sub,insf,...)
	if c:IsStatus(STATUS_COPYING_EFFECT) then return end
	local val={...}
	local t={}
	local n={}
	if #val%2~=0 then return end
	for i=1,#val do
		if i%2~=0 then
			table.insert(t,val[i])
		else
			table.insert(n,val[i])
		end
	end
	if #t~=#n then return end
	local fun={}
	for i=1,#t do
		for j=1,n[i] do
			table.insert(fun,t[i])
		end
	end
	return Fusion.AddProcMix(c,sub,insf,table.unpack(fun))
end
function Fusion.AddUnionFusionProc(c)
	Fusion.AddContactProc(c,Fusion.UnionFusFilter,Fusion.UnionFusOp,nil,nil,SUMMON_TYPE_FUSION,nil,false)
end
function Fusion.UnionFusFilter(tp)
	return Duel.GetMatchingGroup(aux.FaceupFilter(Card.IsAbleToDeckOrExtraAsCost),tp,LOCATION_ONFIELD,0,nil)
end
function Fusion.UnionFusOp(g,tp)
	Duel.SendtoDeck(g,nil,SEQ_DECKBOTTOM,REASON_COST+REASON_MATERIAL)
	local og=Duel.GetOperatedGroup():Filter(Card.IsLocation,nil,LOCATION_DECK)
	if #og>1 then Duel.SortDeckbottom(tp,tp,#og) end
end
`,Ve=`--The function generates a default Fusion Summon effect. By default it's usable for Spells/Traps, usage in monsters requires changing type and code afterwards.
--c				card that uses the effect
--fusfilter		filter for the monster to be Fusion Summoned
--matfilter		restriction on the default materials returned by GetFusionMaterial
--extrafil		function that returns a group of extra cards that can be used as fusion materials, and as second optional parameter the additional filter function
--extraop		function called right before sending the monsters to the graveyard as material
--gc			mandatory card or function returning a group to be used (for effects like Soprano)
--stage2		function called after the monster has been summoned
--exactcount
--location		location where to summon fusion monsters from (default LOCATION_EXTRA)
--chkf			FUSPROC flags for the fusion summon
--desc			summon effect description


Fusion.ExtraGroup=nil
local geff=Effect.GlobalEffect()
geff:SetType(EFFECT_TYPE_FIELD)
geff:SetCode(EFFECT_EXTRA_FUSION_MATERIAL)
geff:SetProperty(EFFECT_FLAG_SET_AVAILABLE+EFFECT_FLAG_IGNORE_IMMUNE)
geff:SetTargetRange(0xff,0xff)
geff:SetTarget(function(e,c)
	return Fusion.ExtraGroup and Fusion.ExtraGroup:IsContains(c)
end)
geff:SetValue(aux.TRUE)
Duel.RegisterEffect(geff,0)

Debug.ReloadFieldBegin=(function()
	local old=Debug.ReloadFieldBegin
	return function(...)
			old(...)
			geff=Effect.GlobalEffect()
			geff:SetType(EFFECT_TYPE_FIELD)
			geff:SetCode(EFFECT_EXTRA_FUSION_MATERIAL)
			geff:SetProperty(EFFECT_FLAG_SET_AVAILABLE+EFFECT_FLAG_IGNORE_IMMUNE)
			geff:SetTargetRange(0xff,0xff)
			geff:SetTarget(function(e,c)
				return Fusion.ExtraGroup and Fusion.ExtraGroup:IsContains(c)
			end)
			geff:SetValue(aux.TRUE)
			Duel.RegisterEffect(geff,0)
		end
	end
)()

Duel.GetFusionMaterial=(function()
	local oldfunc=Duel.GetFusionMaterial
	return function(tp)
		local res=oldfunc(tp)
		local g=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_EXTRA,0,nil,EFFECT_EXTRA_FUSION_MATERIAL)
		if #g>0 then
			res:Merge(g)
		end
		return res
	end
end)()

--Returns the first EFFECT_EXTRA_FUSION_MATERIAL applied on Card c.
--If summon_card is provided, it will also check if the effect's value function applies to that card.
--Card.IsHasEffect alone cannot be used because it would return the above effect as well.
local function GetExtraMatEff(c,summon_card)
	local effs={c:IsHasEffect(EFFECT_EXTRA_FUSION_MATERIAL)}
	for _,eff in ipairs(effs) do
		if eff~=geff then
			if not summon_card then
				return eff
			end
			local val=eff:GetValue()
			if (type(val)=="function" and val(eff,summon_card)) or val==1 then
				return eff
			end
		end
	end
end
--Once per turn check for EFFECT_EXTRA_FUSION_MATERIAL effects.
--Removes cards from the material pool group if the OPT of the
--EFFECT_EXTRA_FUSION_MATERIAL effect has already been used.
--Returns the main material group and the extra material group separately, both
--of which are then passed to Fusion.SummonEffFilter.
local function ExtraMatOPTCheck(mg1,e,tp,extrafil,efmg)
	local extra_feff_mg=mg1:Filter(GetExtraMatEff,nil)
	if #extra_feff_mg>0 then
		local extra_feff=GetExtraMatEff(extra_feff_mg:GetFirst())
		--Check if you need to remove materials from the pool if count limit has been used
		if extra_feff and not extra_feff:CheckCountLimit(tp) then
			--If "extrafil" exists and it doesn't return anything in
			--the GY (so that effects like "Dragon's Mirror" are excluded),
			--remove all the EFFECT_EXTRA_FUSION_MATERIAL cards
			--that are in the GY from the material group.
			--Hardcoded to LOCATION_GRAVE since it's currently
			--impossible to get the TargetRange of the
			--EFFECT_EXTRA_FUSION_MATERIAL effect (but the only OPT effect atm uses the GY).
			local extra_feff_loc=extra_feff:GetTargetRange()
			if extrafil then
				local extrafil_g=extrafil(e,tp,mg1)
				if extrafil_g and #extrafil_g>0 and not extrafil_g:IsExists(Card.IsLocation,1,nil,extra_feff_loc) then
					mg1:Sub(extra_feff_mg:Filter(Card.IsLocation,nil,extra_feff_loc))
					efmg:Clear()
				elseif not extrafil_g then
					mg1:Sub(extra_feff_mg:Filter(Card.IsLocation,nil,extra_feff_loc))
					efmg:Clear()
				end
			--If "extrafil" doesn't exist then remove all the
			--EFFECT_EXTRA_FUSION_MATERIAL cards from the material group.
			--A more complete implementation would check for cases where the
			--Fusion Summoning effect can use the whole field (including LOCATION_SZONE),
			--but it's currently not possible to know if that is the case
			--(only relevant for "Fullmetalfoes Alkahest" atm, but he's not OPT).
			else
				mg1:Sub(extra_feff_mg:Filter(Card.IsLocation,nil,extra_feff_loc))
				efmg:Clear()
			end
		end
	elseif #efmg>0 then
		local extra_feff=GetExtraMatEff(efmg:GetFirst())
		if extra_feff and not extra_feff:CheckCountLimit(tp) then
			efmg:Clear()
		end
	end
	return mg1,efmg
end

Fusion.CreateSummonEff = aux.FunctionWithNamedArgs(
function(c,fusfilter,matfilter,extrafil,extraop,gc,stage2,exactcount,value,location,chkf,desc,preselect,nosummoncheck,extratg,mincount,maxcount,sumpos)
	local e1=Effect.CreateEffect(c)
	if desc then
		e1:SetDescription(desc)
	else
		e1:SetDescription(1170)
	end
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_FUSION_SUMMON)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetTarget(Fusion.SummonEffTG(fusfilter,matfilter,extrafil,extraop,gc,stage2,exactcount,value,location,chkf,preselect,nosummoncheck,extratg,mincount,maxcount,sumpos))
	e1:SetOperation(Fusion.SummonEffOP(fusfilter,matfilter,extrafil,extraop,gc,stage2,exactcount,value,location,chkf,preselect,nosummoncheck,mincount,maxcount,sumpos))
	return e1
end,"handler","fusfilter","matfilter","extrafil","extraop","gc","stage2","exactcount","value","location","chkf","desc","preselect","nosummoncheck","extratg","mincount","maxcount","sumpos")
function Fusion.RegisterSummonEff(c,...)
	local tab=type(c)=="table"
	local e1=Fusion.CreateSummonEff(tab and c or c,...)
	Card.RegisterEffect((tab and c["handler"] or c),e1)
	return e1
end
function Fusion.SummonEffFilter(c,fusfilter,e,tp,mg,gc,chkf,value,sumlimit,nosummoncheck,sumpos,efmg)
	--efmg is the group of Fusion Materials with an EFFECT_EXTRA_FUSION_MATERIAL effect.
	--If any materials in that group with that effect are valid materials for Card c
	--then merge those into mg before performing the check below.
	--Attempt to fix the interaction between an EFFECT_EXTRA_FUSION_MATERIAL effect
	--and Fusion Summoning effects that normally allow you to only use a single location
	--(e.g. with "Flash Fusion" you can normally only use monsters on your field).
	if efmg then
		mg:Merge(efmg:Filter(GetExtraMatEff,nil,c))
	end
	return c:IsType(TYPE_FUSION) and (not fusfilter or fusfilter(c,tp)) and (nosummoncheck or c:IsCanBeSpecialSummoned(e,value,tp,sumlimit,false,sumpos))
			and c:CheckFusionMaterial(mg,gc,chkf)
end

function Fusion.ForcedMatValidity(c,e)
	if c==e:GetHandler() then
		return not c:IsRelateToEffect(e)
	end
	return c:IsImmuneToEffect(e)
end

Fusion.SummonEffTG = aux.FunctionWithNamedArgs(
function(fusfilter,matfilter,extrafil,extraop,gc2,stage2,exactcount,value,location,chkf,preselect,nosummoncheck,extratg,mincount,maxcount,sumpos)
	sumpos = sumpos or POS_FACEUP
	return	function(e,tp,eg,ep,ev,re,r,rp,chk)
				location=location or LOCATION_EXTRA
				if not chkf or ((chkf&PLAYER_NONE)~=PLAYER_NONE) then
					chkf=chkf and chkf|tp or tp
				end
				local sumlimit=(chkf&(FUSPROC_NOTFUSION|FUSPROC_NOLIMIT))~=0
				local notfusion=(chkf&FUSPROC_NOTFUSION)~=0
				if not value then value=0 end
				value = value|MATERIAL_FUSION
				if not notfusion then
					value = value|SUMMON_TYPE_FUSION
				end
				local gc=gc2
				gc=type(gc)=="function" and gc(e,tp,eg,ep,ev,re,r,rp,chk) or gc
				gc=type(gc)=="Card" and Group.FromCards(gc) or gc
				matfilter=matfilter or aux.LimitParams(Card.IsAbleToGrave)
				stage2 = stage2 or aux.TRUE
				if chk==0 then
					--Separate the Fusion Materials filtered by matfilter
					--and the ones with an EFFECT_EXTRA_FUSION_MATERIAL effect.
					--Both will be passed to Fusion.SummonEffFilter later.
					local fmg_all=Duel.GetFusionMaterial(tp)
					local mg1=fmg_all:Filter(matfilter,nil,e,tp,0)
					local efmg=fmg_all:Filter(GetExtraMatEff,nil)
					local checkAddition=nil
					local repl_flag=false
					if #efmg>0 then
						local extra_feff=GetExtraMatEff(efmg:GetFirst())
						if extra_feff and extra_feff:GetLabelObject() then
							local repl_function=extra_feff:GetLabelObject()
							repl_flag=true
							-- no extrafil (Poly):
							if not extrafil then
								local ret = {repl_function[1](e,tp,mg1)}
								if ret[1] then
									ret[1]:Match(matfilter,nil,e,tp,0)
									if repl_function[2] then
										ret[1]:Match(repl_function[2],nil,e,tp)
										efmg:Match(repl_function[2],nil,e,tp)
									end
									Fusion.ExtraGroup=ret[1]:Filter(Card.IsCanBeFusionMaterial,nil,nil,value):Match(aux.NOT(Card.IsImmuneToEffect),nil,e)
									mg1:Merge(ret[1])
								end
								checkAddition=ret[2]
							-- extrafil but no fcheck (Shaddoll Fusion):
							elseif extrafil then
								local ret = {extrafil(e,tp,mg1)}
								local repl={repl_function[1](e,tp,mg1)}
								if ret[1] then
									repl[1]:Match(matfilter,nil,e,tp,0)
									ret[1]:Merge(repl[1])
									Fusion.ExtraGroup=ret[1]:Filter(Card.IsCanBeFusionMaterial,nil,nil,value):Match(aux.NOT(Card.IsImmuneToEffect),nil,e)
									mg1:Merge(ret[1])
								end
								if ret[2] then
									-- extrafil and fcheck (Cynet Fusion):
									checkAddition=aux.AND(ret[2],repl[2])
								else
									checkAddition=repl[2]
								end
							end
						end
					end
					if not repl_flag and extrafil then
						local ret = {extrafil(e,tp,mg1)}
						if ret[1] then
							Fusion.ExtraGroup=ret[1]:Filter(Card.IsCanBeFusionMaterial,nil,nil,value):Match(aux.NOT(Card.IsImmuneToEffect),nil,e)
							mg1:Merge(ret[1])
						end
						checkAddition=ret[2]
					end
					if gc and not mg1:Includes(gc) then
						Fusion.ExtraGroup=nil
						return false
					end
					Fusion.CheckAdditional=checkAddition
					mg1:Match(Card.IsCanBeFusionMaterial,nil,nil,value):Match(aux.NOT(Card.IsImmuneToEffect),nil,e)
					Fusion.CheckExact=exactcount
					Fusion.CheckMin=mincount
					Fusion.CheckMax=maxcount
					--Adjust the main material group and the extra material group accordingly
					--if an OPT EFFECT_EXTRA_FUSION_MATERIAL effect has already been used.
					--Both will be passed to Fusion.SummonEffFilter later.
					mg1,efmg=ExtraMatOPTCheck(mg1,e,tp,extrafil,efmg)
					local res=Duel.IsExistingMatchingCard(Fusion.SummonEffFilter,tp,location,0,1,nil,fusfilter,e,tp,mg1,gc,chkf,value&0xffffffff,sumlimit,nosummoncheck,sumpos,efmg)
					Fusion.CheckAdditional=nil
					Fusion.ExtraGroup=nil
					if not res and not notfusion then
						for _,ce in ipairs({Duel.GetPlayerEffect(tp,EFFECT_CHAIN_MATERIAL)}) do
							local fgroup=ce:GetTarget()
							local mg=fgroup(ce,e,tp,value)
							if #mg>0 and (not Fusion.CheckExact or #mg==Fusion.CheckExact) and (not Fusion.CheckMin or #mg>=Fusion.CheckMin) then
								local mf=ce:GetValue()
								local fcheck=nil
								if ce:GetLabelObject() then fcheck=ce:GetLabelObject():GetOperation() end
								Fusion.CheckAdditional=checkAddition
								if fcheck then
									if checkAddition then Fusion.CheckAdditional=aux.AND(checkAddition,fcheck) else Fusion.CheckAdditional=fcheck end
								end
								Fusion.ExtraGroup=mg
								if Duel.IsExistingMatchingCard(Fusion.SummonEffFilter,tp,location,0,1,nil,aux.AND(mf,fusfilter or aux.TRUE),e,tp,mg,gc,chkf,value,sumlimit,nosummoncheck,sumpos) then
									res=true
									Fusion.CheckAdditional=nil
									Fusion.ExtraGroup=nil
									break
								end
								Fusion.CheckAdditional=nil
								Fusion.ExtraGroup=nil
							end
						end
					end
					Fusion.CheckExact=nil
					Fusion.CheckMin=nil
					Fusion.CheckMax=nil
					return res
				end
				Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,location)
				if extratg then extratg(e,tp,eg,ep,ev,re,r,rp,chk) end
			end
end,"fusfilter","matfilter","extrafil","extraop","gc","stage2","exactcount","value","location","chkf","preselect","nosummoncheck","extratg","mincount","maxcount","sumpos")
function aux.GrouptoCardid(g)
	local res={}
	for card in aux.Next(g) do
		res[card:GetCardID()] = true
	end
	return res
end
function Fusion.ChainMaterialPrompt(effswithgroup,cardID,tp,e)
	local effs = {}
	for i,eff in ipairs(effswithgroup) do
		if eff[2][cardID] ~= nil then
			table.insert(effs,i)
		end
	end
	if #effs == 1 then return effs[1] end
	local desctable = {}
	for _,index in ipairs(effs) do
		table.insert(desctable,effswithgroup[index][1]:GetDescription())
	end
	return effs[Duel.SelectOption(tp,false,table.unpack(desctable)) + 1]
end
Fusion.SummonEffOP = aux.FunctionWithNamedArgs(
function (fusfilter,matfilter,extrafil,extraop,gc2,stage2,exactcount,value,location,chkf,preselect,nosummoncheck,mincount,maxcount,sumpos)
	sumpos = sumpos or POS_FACEUP
	return	function(e,tp,eg,ep,ev,re,r,rp)
				location=location or LOCATION_EXTRA
				if not chkf or ((chkf&PLAYER_NONE)~=PLAYER_NONE) then
					chkf=chkf and chkf|tp or tp
				end
				if not preselect then chkf=chkf|FUSPROC_CANCELABLE end
				local sumlimit=(chkf&(FUSPROC_NOTFUSION|FUSPROC_NOLIMIT))~=0
				local notfusion=(chkf&FUSPROC_NOTFUSION)~=0
				if not value then value=0 end
				if not notfusion then
					value = value|SUMMON_TYPE_FUSION|MATERIAL_FUSION
				end
				local gc=gc2
				gc=type(gc)=="function" and gc(e,tp,eg,ep,ev,re,r,rp,chk) or gc
				gc=type(gc)=="Card" and Group.FromCards(gc) or gc
				matfilter=matfilter or aux.LimitParams(Card.IsAbleToGrave)
				stage2 = stage2 or aux.TRUE
				local checkAddition
				--Same as line 167 above
				local fmg_all=Duel.GetFusionMaterial(tp)
				local mg1=fmg_all:Filter(matfilter,nil,e,tp,1)
				local efmg=fmg_all:Filter(GetExtraMatEff,nil)
				local extragroup=nil
				local repl_flag=false
				local function filter_material_immunity_and_necrovalley(card,fvalue,feffect)
					return card:IsCanBeFusionMaterial(nil,fvalue) and not card:IsImmuneToEffect(feffect) and aux.nvfilter(card)
				end
				if #efmg>0 then
					local extra_feff=GetExtraMatEff(efmg:GetFirst())
					if extra_feff and extra_feff:GetLabelObject() then
						local repl_function=extra_feff:GetLabelObject()
						repl_flag=true
						-- no extrafil (Poly):
						if not extrafil then
							local ret = {repl_function[1](e,tp,mg1)}
							if ret[1] then
								ret[1]:Match(matfilter,nil,e,tp,1)
								if repl_function[2] then
									ret[1]:Match(repl_function[2],nil,e,tp)
									efmg:Match(repl_function[2],nil,e,tp)
								end
								Fusion.ExtraGroup=ret[1]:Filter(filter_material_immunity_and_necrovalley,nil,value,e)
								mg1:Merge(ret[1])
							end
							checkAddition=ret[2]
						-- extrafil but no fcheck (Shaddoll Fusion):
						elseif extrafil then
							local ret = {extrafil(e,tp,mg1)}
							local repl={repl_function[1](e,tp,mg1)}
							if ret[1] then
								repl[1]:Match(matfilter,nil,e,tp,1)
								ret[1]:Merge(repl[1])
								Fusion.ExtraGroup=ret[1]:Filter(filter_material_immunity_and_necrovalley,nil,value,e)
								mg1:Merge(ret[1])
							end
							if ret[2] then
								-- extrafil and fcheck (Cynet Fusion):
								checkAddition=aux.AND(ret[2],repl[2])
							else
								checkAddition=repl[2]
							end
						end
					end
				end
				if not repl_flag and extrafil then
					local ret = {extrafil(e,tp,mg1)}
					if ret[1] then
						Fusion.ExtraGroup=ret[1]:Filter(filter_material_immunity_and_necrovalley,nil,value,e)
						extragroup=ret[1]
						mg1:Merge(ret[1])
					end
					checkAddition=ret[2]
				end
				mg1:Match(filter_material_immunity_and_necrovalley,nil,value,e)
				if gc and (not mg1:Includes(gc) or gc:IsExists(Fusion.ForcedMatValidity,1,nil,e)) then
					Fusion.ExtraGroup=nil
					return false
				end
				Fusion.CheckExact=exactcount
				Fusion.CheckMin=mincount
				Fusion.CheckMax=maxcount
				Fusion.CheckAdditional=checkAddition
				local effswithgroup={}
				--Same as line 191 above
				mg1,efmg=ExtraMatOPTCheck(mg1,e,tp,extrafil,efmg)
				local sg1=Duel.GetMatchingGroup(Fusion.SummonEffFilter,tp,location,0,nil,fusfilter,e,tp,mg1,gc,chkf,value&0xffffffff,sumlimit,nosummoncheck,sumpos,efmg)
				if #sg1>0 then
					table.insert(effswithgroup,{e,aux.GrouptoCardid(sg1)})
				end
				Fusion.ExtraGroup=nil
				Fusion.CheckAdditional=nil
				if not notfusion then
					local extraeffs = {Duel.GetPlayerEffect(tp,EFFECT_CHAIN_MATERIAL)}
					for _,ce in ipairs(extraeffs) do
						local fgroup=ce:GetTarget()
						local mg2=fgroup(ce,e,tp,value)
						if #mg2>0 and (not Fusion.CheckExact or #mg2==Fusion.CheckExact) and (not Fusion.CheckMin or #mg2>=Fusion.CheckMin) then
							local mf=ce:GetValue()
							local fcheck=nil
							if ce:GetLabelObject() then fcheck=ce:GetLabelObject():GetOperation() end
							Fusion.CheckAdditional=checkAddition
							if fcheck then
								if checkAddition then Fusion.CheckAdditional=aux.AND(checkAddition,fcheck) else Fusion.CheckAdditional=fcheck end
							end
							Fusion.ExtraGroup=mg2
							local sg2=Duel.GetMatchingGroup(Fusion.SummonEffFilter,tp,location,0,nil,aux.AND(mf,fusfilter or aux.TRUE),e,tp,mg2,gc,chkf,value,sumlimit,nosummoncheck,sumpos)
							if #sg2 > 0 then
								table.insert(effswithgroup,{ce,aux.GrouptoCardid(sg2)})
								sg1:Merge(sg2)
							end
							Fusion.CheckAdditional=nil
							Fusion.ExtraGroup=nil
						end
					end
				end
				if #sg1>0 then
					local sg=sg1:Clone()
					local mat1=Group.CreateGroup()
					local sel=nil
					local backupmat=nil
					local tc=nil
					local ce=nil
					while #mat1==0 do
						Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
						tc=sg:Select(tp,1,1,nil):GetFirst()
						if preselect and preselect(e,tc)==false then
							return
						end
						sel=effswithgroup[Fusion.ChainMaterialPrompt(effswithgroup,tc:GetCardID(),tp,e)]
						if sel[1]==e then
							Fusion.CheckAdditional=checkAddition
							Fusion.ExtraGroup=extragroup
							mat1=Duel.SelectFusionMaterial(tp,tc,mg1,gc,chkf)
						else
							ce=sel[1]
							local fcheck=nil
							if ce:GetLabelObject() then fcheck=ce:GetLabelObject():GetOperation() end
							Fusion.CheckAdditional=checkAddition
							if fcheck then
								if checkAddition then Fusion.CheckAdditional=aux.AND(checkAddition,fcheck) else Fusion.CheckAdditional=fcheck end
							end
							Fusion.ExtraGroup=ce:GetTarget()(ce,e,tp,value)
							mat1=Duel.SelectFusionMaterial(tp,tc,Fusion.ExtraGroup,gc,chkf)
						end
					end
					if sel[1]==e then
						Fusion.ExtraGroup=nil
						backupmat=mat1:Clone()
						if not notfusion then
							tc:SetMaterial(mat1)
						end
						--Checks for the case that the Fusion Summoning effect has an "extraop"
						local extra_feff_mg=mat1:Filter(GetExtraMatEff,nil,tc)
						if #extra_feff_mg>0 and extraop then
							local extra_feff=GetExtraMatEff(extra_feff_mg:GetFirst(),tc)
							if extra_feff then
								local extra_feff_op=extra_feff:GetOperation()
								--If the operation of the EFFECT_EXTRA_FUSION_MATERIAL effect is different than "extraop",
								--it's not OPT or it hasn't been used yet, and the player
								--chooses to apply the effect, then select which cards
								--the effect will be applied to and execute its operation.
								if extra_feff_op and extraop~=extra_feff_op and extra_feff:CheckCountLimit(tp) then
									local flag=nil
									if extrafil then
										local extrafil_g=extrafil(e,tp,mg1)
										if #extrafil_g>=0 and not extrafil_g:IsExists(Card.IsLocation,1,nil,extra_feff:GetTargetRange()) then
											--The Fusion effect by default does not use the GY
											--so the player is forced to apply this effect.
											mat1:Sub(extra_feff_mg)
											extra_feff_op(e,tc,tp,extra_feff_mg)
											flag=true
										elseif #extrafil_g>=0 and Duel.SelectEffectYesNo(tp,extra_feff:GetHandler()) then
											--Select which cards you'll apply the
											--EFFECT_EXTRA_FUSION_MATERIAL effect to
											--and execute its operation.
											Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RESOLVECARD)
											local g=extra_feff_mg:Select(tp,1,#extra_feff_mg,nil)
											if #g>0 then
												mat1:Sub(g)
												extra_feff_op(e,tc,tp,g)
												flag=true
											end
										end
									else
										--The Fusion effect by default does not use the GY
										--so the player is forced to apply this effect.
										mat1:Sub(extra_feff_mg)
										extra_feff_op(e,tc,tp,extra_feff_mg)
										flag=true
									end
									--If the EFFECT_EXTRA_FUSION_MATERIAL effect is OPT
									--then "use" its count limit.
									if flag and extra_feff:CheckCountLimit(tp) then
										extra_feff:UseCountLimit(tp,1)
									end
								end
							end
						end
						if extraop then
							if extraop(e,tc,tp,mat1)==false then return end
						end
						if #mat1>0 then
							--Split the group of selected materials to
							--"extra_feff_mg" and "normal_mg", send "normal_mg"
							--to the GY, and execute the operation of the
							--EFFECT_EXTRA_FUSION_MATERIAL effect, if it exists.
							--If it doesn't exist then send the extra materials to the GY.
							local extra_feff_mg,normal_mg=mat1:Split(GetExtraMatEff,nil,tc)
							local extra_feff
							if #extra_feff_mg>0 then extra_feff=GetExtraMatEff(extra_feff_mg:GetFirst(),tc) end
							if #normal_mg>0 and (not extra_feff or extra_feff:GetLabel()~=160018042) then
								normal_mg=normal_mg:AddMaximumCheck()
								Duel.SendtoGrave(normal_mg,REASON_EFFECT+REASON_MATERIAL+REASON_FUSION)
							end
							if extra_feff then
								local extra_feff_op=extra_feff:GetOperation()
								if extra_feff_op then
									extra_feff_op(e,tc,tp,extra_feff_mg)
								else
									extra_feff_mg=extra_feff_mg:AddMaximumCheck()
									Duel.SendtoGrave(extra_feff_mg,REASON_EFFECT+REASON_MATERIAL+REASON_FUSION)
								end
								--If the EFFECT_EXTRA_FUSION_MATERIAL effect is OPT
								--then "use" its count limit.
								if extra_feff:CheckCountLimit(tp) then
									extra_feff:UseCountLimit(tp,1)
								end
							end
						end
						Duel.BreakEffect()
						Duel.SpecialSummonStep(tc,value,tp,tp,sumlimit,false,sumpos)
					else
						Fusion.CheckAdditional=nil
						Fusion.ExtraGroup=nil
						ce:GetOperation()(sel[1],e,tp,tc,mat1,value,nil,sumpos)
						backupmat=tc:GetMaterial():Clone()
					end
					stage2(e,tc,tp,backupmat,0)
					Duel.SpecialSummonComplete()
					stage2(e,tc,tp,backupmat,3)
					if (chkf&FUSPROC_NOTFUSION)==0 then
						tc:CompleteProcedure()
					end
					stage2(e,tc,tp,backupmat,1)
				end
				stage2(e,nil,tp,nil,2)
				Fusion.CheckMin=nil
				Fusion.CheckMax=nil
				Fusion.CheckExact=nil
				Fusion.CheckAdditional=nil
			end
end,"fusfilter","matfilter","extrafil","extraop","gc","stage2","exactcount","value","location","chkf","preselect","nosummoncheck","mincount","maxcount","sumpos")
function Fusion.BanishMaterial(e,tc,tp,sg)
	Duel.Remove(sg,POS_FACEUP,REASON_EFFECT+REASON_MATERIAL+REASON_FUSION)
	sg:Clear()
end
function Fusion.ShuffleMaterial(e,tc,tp,sg)
	local rg=sg:Filter(Card.IsFacedown,nil)
	local hg=sg:Filter(Card.IsLocation,nil,LOCATION_GRAVE|LOCATION_REMOVED)
	if #rg>0 then Duel.ConfirmCards(1-tp,rg) end
	if #hg>0 then Duel.HintSelection(hg,true) end
	local tg=sg:AddMaximumCheck()
	Duel.SendtoDeck(tg,nil,2,REASON_EFFECT|REASON_MATERIAL|REASON_FUSION)
	sg:Clear()
end
function Fusion.OnFieldMat(filter,...)
	if type(filter) == "Card" then
		--filter is actually the card parameter
		return filter:IsOnField() and filter:IsAbleToGrave()
	end
	local funs={filter,...}
	return function (c,...)
		local res = c:IsOnField()
		if res then
			for i,fil in ipairs(funs) do
				if not fil(c,...) then
					return false
				end
			end
		end
		return res
	end
end
function Fusion.InHandMat(filter,...)
	if type(filter) == "Card" then
		--filter is actually the card parameter
		return filter:IsLocation(LOCATION_HAND) and filter:IsAbleToGrave()
	end
	local funs={filter,...}
	return function (c,...)
		local res = c:IsLocation(LOCATION_HAND)
		if res then
			for i,fil in ipairs(funs) do
				if not fil(c,...) then
					return false
				end
			end
		end
		return res
	end
end
function Fusion.IsMonsterFilter(f1,...)
	local funs={f1,...}
	return	function(c,...)
		local res = c:IsMonster()
		if res then
			for i,fil in ipairs(funs) do
				if not fil(c,...) then
					return false
				end
			end
		end
		return res
	end
end
function Fusion.ForcedHandler(e)
	return e:GetHandler()
end
function Fusion.CheckWithHandler(fun,...)
	local funs={fun,...}
	return function(c,e,...)
		if c==e:GetHandler() then
			return true
		end
		for i,fil in ipairs(funs) do
			if fil(c,e,...) then
				return true
			end
		end
		return false
	end
end
`,Ke=`Gemini={}

Card.IsGeminiStatus=Card.IsGeminiState
Card.EnableGeminiStatus=Card.EnableGeminiState

function Gemini.AddProcedure(c)
	--Can be Normal Summoned again
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_GEMINI_SUMMONABLE)
	c:RegisterEffect(e1)
	--Becomes Normal Type if not yet summoned twice
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetProperty(EFFECT_FLAG_SINGLE_RANGE+EFFECT_FLAG_IGNORE_IMMUNE)
	e2:SetCode(EFFECT_ADD_TYPE)
	e2:SetRange(LOCATION_MZONE|LOCATION_GRAVE)
	e2:SetCondition(Gemini.NormalStatusCondition)
	e2:SetValue(TYPE_NORMAL)
	c:RegisterEffect(e2)
	local e3=e2:Clone()
	e3:SetCode(EFFECT_REMOVE_TYPE)
	e3:SetValue(TYPE_EFFECT)
	c:RegisterEffect(e3)
end

function Gemini.EffectStatusCondition(effect)
	local c=effect:GetHandler()
	return not c:IsDisabled() and c:IsGeminiStatus()
end

function Gemini.NormalStatusCondition(effect)
	local c=effect:GetHandler()
	return c:IsFaceup() and not c:IsGeminiStatus()
end`,qe=`if not aux.LinkProcedure then
	aux.LinkProcedure = {}
	Link = aux.LinkProcedure
end
if not Link then
	Link = aux.LinkProcedure
end
--Link Summon
function Link.AddProcedure(c,f,min,max,specialchk,desc,spcon)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	if desc then
		e1:SetDescription(desc)
	else
		e1:SetDescription(1174)
	end
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetRange(LOCATION_EXTRA)
	if max==nil then max=c:GetLink() end
	e1:SetCondition(Link.Condition(f,min,max,specialchk,spcon))
	e1:SetTarget(Link.Target(f,min,max,specialchk,spcon))
	e1:SetOperation(Link.Operation(f,min,max,specialchk))
	e1:SetValue(SUMMON_TYPE_LINK)
	c:RegisterEffect(e1)
end
function Link.ConditionFilter(c,f,lc,tp)
	local res1=c:IsCanBeLinkMaterial(lc,tp) and (not f or f(c,lc,SUMMON_TYPE_LINK|MATERIAL_LINK,tp))
	local res2=false
	local formud_eff=c:IsHasEffect(EFFECT_FORMUD_SKIPPER)
	if formud_eff then
		local label={formud_eff:GetLabel()}
		for i=1,#label-1,2 do
			c:AssumeProperty(label[i],label[i+1])
		end
		res2=c:IsCanBeLinkMaterial(lc,tp) and (not f or f(c,lc,SUMMON_TYPE_LINK|MATERIAL_LINK,tp))
	end
	return res1 or res2
end
function Link.GetLinkCount(c)
	if c:IsLinkMonster() and c:GetLink()>1 then
		return 1+0x10000*c:GetLink()
	else return 1 end
end
function Link.CheckRecursive(c,tp,sg,mg,lc,minc,maxc,f,specialchk,og,emt,filt)
	if #sg>maxc then return false end
	filt=filt or {}
	sg:AddCard(c)
	for _,filt in ipairs(filt) do
		if not filt[2](c,filt[3],tp,sg,mg,lc,filt[1],1) then
			sg:RemoveCard(c)
			return false
		end
	end
	if not og:IsContains(c) then
		local res=aux.CheckValidExtra(c,tp,sg,mg,lc,emt,filt)
		if not res then
			sg:RemoveCard(c)
			return false
		end
	end
	local res=Link.CheckGoal(tp,sg,lc,minc,f,specialchk,filt)
		or (#sg<maxc and mg:IsExists(Link.CheckRecursive,1,sg,tp,sg,mg,lc,minc,maxc,f,specialchk,og,emt,{table.unpack(filt)}))
	sg:RemoveCard(c)
	return res
end
function Link.CheckRecursive2(c,tp,sg,sg2,secondg,mg,lc,minc,maxc,f,specialchk,og,emt,filt)
	if #sg>maxc then return false end
	sg:AddCard(c)
	for _,filt in ipairs(filt) do
		if not filt[2](c,filt[3],tp,sg,mg,lc,filt[1],1) then
			sg:RemoveCard(c)
			return false
		end
	end
	if not og:IsContains(c) then
		local res=aux.CheckValidExtra(c,tp,sg,mg,lc,emt,filt)
		if not res then
			sg:RemoveCard(c)
			return false
		end
	end
	if #(sg2-sg)==0 then
		if secondg and #secondg>0 then
			local res=secondg:IsExists(Link.CheckRecursive,1,sg,tp,sg,mg,lc,minc,maxc,f,specialchk,og,emt,{table.unpack(filt)})
			sg:RemoveCard(c)
			return res
		else
			local res=Link.CheckGoal(tp,sg,lc,minc,f,specialchk,{table.unpack(filt)})
			sg:RemoveCard(c)
			return res
		end
	end
	local res=Link.CheckRecursive2((sg2-sg):GetFirst(),tp,sg,sg2,secondg,mg,lc,minc,maxc,f,specialchk,og,emt,filt)
	sg:RemoveCard(c)
	return res
end
function Link.CheckGoal(tp,sg,lc,minc,f,specialchk,filt)
	for _,filt in ipairs(filt) do
		if not sg:IsExists(filt[2],1,nil,filt[3],tp,sg,Group.CreateGroup(),lc,filt[1],1) then
			return false
		end
	end
	return #sg>=minc and sg:CheckWithSumEqual(Link.GetLinkCount,lc:GetLink(),#sg,#sg)
		and (not specialchk or specialchk(sg,lc,SUMMON_TYPE_LINK|MATERIAL_LINK,tp)) and Duel.GetLocationCountFromEx(tp,tp,sg,lc)>0
end
function Link.Condition(f,minc,maxc,specialchk,spcon)
	return	function(e,c,must,g,min,max)
				if c==nil then return true end
				if c:IsType(TYPE_PENDULUM) and c:IsFaceup() then return false end
				local tp=c:GetControler()
				if spcon and not spcon(e,e,tp,SUMMON_TYPE_LINK) then
					return false
				end
				if not g then
					g=Duel.GetMatchingGroup(Card.IsFaceup,tp,LOCATION_MZONE,0,nil)
				end
				local mg=g:Filter(Link.ConditionFilter,nil,f,c,tp)
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_LINK)
				if must then mustg:Merge(must) end
				if min and min < minc then return false end
				if max and max > maxc then return false end
				min = min or minc
				max = max or maxc
				if mustg:IsExists(aux.NOT(Link.ConditionFilter),1,nil,f,c,tp) or #mustg>max then return false end
				local emt,tg=aux.GetExtraMaterials(tp,mustg+mg,c,SUMMON_TYPE_LINK)
				tg:Match(Link.ConditionFilter,nil,f,c,tp)
				local mg_tg=mg+tg
				local res=mg_tg:Includes(mustg) and #mustg<=max
				if res then
					if #mustg==max then
						local sg=Group.CreateGroup()
						res=mustg:IsExists(Link.CheckRecursive,1,sg,tp,sg,mg_tg,c,min,max,f,specialchk,mg,emt)
					elseif #mustg<max then
						local sg=mustg
						res=mg_tg:IsExists(Link.CheckRecursive,1,sg,tp,sg,mg_tg,c,min,max,f,specialchk,mg,emt)
					end
				end
				aux.DeleteExtraMaterialGroups(emt)
				return res
			end
end
function Link.Target(f,minc,maxc,specialchk,spcon)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,c,must,g,min,max)
				if spcon and not spcon(e,e,tp,SUMMON_TYPE_LINK) then
					return false
				end
				if not g then
					g=Duel.GetMatchingGroup(Card.IsFaceup,tp,LOCATION_MZONE,0,nil)
				end
				if min and min < minc then return false end
				if max and max > maxc then return false end
				min = min or minc
				max = max or maxc
				local mg=g:Filter(Link.ConditionFilter,nil,f,c,tp)
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_LINK)
				if must then mustg:Merge(must) end
				local emt,tg=aux.GetExtraMaterials(tp,mustg+mg,c,SUMMON_TYPE_LINK)
				tg:Match(Link.ConditionFilter,nil,f,c,tp)
				local sg=Group.CreateGroup()
				local finish=false
				local cancel=false
				sg:Merge(mustg)
				local mg_tg=mg+tg
				while #sg<max do
					local filters={}
					if #sg>0 then
						Link.CheckRecursive2(sg:GetFirst(),tp,Group.CreateGroup(),sg,mg_tg,mg_tg,c,min,max,f,specialchk,mg,emt,filters)
					end
					local cg=mg_tg:Filter(Link.CheckRecursive,sg,tp,sg,mg_tg,c,min,max,f,specialchk,mg,emt,{table.unpack(filters)})
					if #cg==0 then break end
					finish=#sg>=min and #sg<=max and Link.CheckGoal(tp,sg,c,min,f,specialchk,filters)
					cancel=not og and Duel.IsSummonCancelable() and #sg==0
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_LMATERIAL)
					local tc=Group.SelectUnselect(cg,sg,tp,finish,cancel,1,1)
					if not tc then break end
					if #mustg==0 or not mustg:IsContains(tc) then
						if not sg:IsContains(tc) then
							sg:AddCard(tc)
						else
							sg:RemoveCard(tc)
						end
					end
				end
				if #sg>0 then
					local filters={}
					Link.CheckRecursive2(sg:GetFirst(),tp,Group.CreateGroup(),sg,mg_tg,mg_tg,c,min,max,f,specialchk,mg,emt,filters)
					sg:KeepAlive()
					e:SetLabelObject({sg,filters,emt})
					return true
				else
					aux.DeleteExtraMaterialGroups(emt)
					return false
				end
			end
end
function Link.Operation(f,minc,maxc,specialchk)
	return	function(e,tp,eg,ep,ev,re,r,rp,c,must,g,min,max)
				local g,filt,emt=table.unpack(e:GetLabelObject())
				for _,ex in ipairs(filt) do
					if ex[3]:GetValue() then
						ex[3]:GetValue()(1,SUMMON_TYPE_LINK,ex[3],ex[1]&g,c,tp)
						if ex[3]:CheckCountLimit(tp) then
							ex[3]:UseCountLimit(tp,1)
						end
					end
				end
				for tc in g:Iter() do
					local formud_eff=tc:IsHasEffect(EFFECT_FORMUD_SKIPPER)
					if formud_eff then
						local res1=tc:IsCanBeLinkMaterial(c,tp) and (not f or f(tc,c,SUMMON_TYPE_LINK|MATERIAL_LINK,tp))
						local label={formud_eff:GetLabel()}
						for i=1,#label-1,2 do
							tc:AssumeProperty(label[i],label[i+1])
						end
						local res2=tc:IsCanBeLinkMaterial(c,tp) and (not f or f(tc,c,SUMMON_TYPE_LINK|MATERIAL_LINK,tp))
						if not res2 or (res1 and res2 and not Duel.SelectEffectYesNo(tp,tc)) then
							Duel.AssumeReset()
						end
					end
				end
				c:SetMaterial(g)
				Duel.SendtoGrave(g,REASON_MATERIAL+REASON_LINK)
				g:DeleteGroup()
				aux.DeleteExtraMaterialGroups(emt)
			end
end
`,Ze=`--constants
-- TYPE_MAXIMUM=0x8000
-- SUMMON_TYPE_MAXIMUM = 0x4e000000 --to check if it is correct
FLAG_MAXIMUM_CENTER=170000000 --flag for center card maximum mode
FLAG_MAXIMUM_SIDE=170000001 --flag for Left/right maximum card
FLAG_MAXIMUM_CENTER_PREONFIELD=170000002 --those two flag are used to check is the card was a maximum monster while on the field (handling to improve later)
FLAG_MAXIMUM_SIDE_PREONFIELD=170000004
FLAG_MAXIMUM_SIDE_RELATION=180000000 --flag to check the related side pieces of a maximum monster
if not aux.MaximumProcedure then
	aux.MaximumProcedure = {}
	Maximum = aux.MaximumProcedure
end
if not Maximum then
	Maximum = aux.MaximumProcedure
end
function Debug.AddMaximumCard(player,center,left,right)
	local c=Debug.AddCard(center,player,player,LOCATION_MZONE,2,POS_FACEUP_ATTACK,true)
	c:RegisterFlagEffect(FLAG_MAXIMUM_CENTER,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD,0,1)
	c:RegisterFlagEffect(FLAG_MAXIMUM_CENTER_PREONFIELD,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD-RESET_TOGRAVE-RESET_LEAVE,0,1)

	local l=Debug.AddCard(left,player,player,LOCATION_MZONE,1,POS_FACEUP_ATTACK,true)
	local r=Debug.AddCard(right,player,player,LOCATION_MZONE,3,POS_FACEUP_ATTACK,true)
	--side
	for _,tc in ipairs({l,r}) do
		tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD,0,1)
		tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE_PREONFIELD,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD-RESET_TOGRAVE-RESET_LEAVE,0,1)
		tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE_RELATION+c:GetCardID(),RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD-RESET_TOGRAVE-RESET_LEAVE,0,1)
	end
	return c
end
--Maximum Summon
function Maximum.AddProcedure(c,desc,...)
	local mats={...}
	c:GetMetatable().MaximumSet=mats
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	if desc then
		e1:SetDescription(desc)
	else
		e1:SetDescription(1079) --to update, it is the pendulum value. 179 seem free?
	end
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetRange(LOCATION_HAND)
	e1:SetCondition(Maximum.Condition(mats))
	e1:SetOperation(Maximum.Operation(mats))
	e1:SetValue(SUMMON_TYPE_MAXIMUM)
	c:RegisterEffect(e1)
	--cannot be changed to def
	local e2=Effect.CreateEffect(c)
	e2:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetCode(EFFECT_CANNOT_CHANGE_POSITION)
	e2:SetCondition(Maximum.centerCon)
	c:RegisterEffect(e2)
	local e2=Effect.CreateEffect(c)
	e2:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetCode(EFFECT_CANNOT_CHANGE_POS_E)
	e2:SetCondition(Maximum.centerCon)
	c:RegisterEffect(e2)
	--tribute handler
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e3:SetRange(0xff)
	e3:SetCode(EVENT_RELEASE)
	e3:SetProperty(EFFECT_FLAG_DELAY)
	e3:SetCountLimit(1)
	e3:SetCondition(Maximum.tribcon)
	e3:SetOperation(Maximum.tribop)
	c:RegisterEffect(e3)
	--leave
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e4:SetRange(0xff)
	e4:SetCode(EVENT_BATTLE_DESTROYED)
	e4:SetProperty(EFFECT_FLAG_DELAY)
	e4:SetCountLimit(1)
	e4:SetCondition(Maximum.battlecon)
	e4:SetOperation(Maximum.battleop)
	c:RegisterEffect(e4)
	--makes so it virtually cannot have any DEF
	local e5=Effect.CreateEffect(c)
	e5:SetType(EFFECT_TYPE_SINGLE)
	e5:SetCode(EFFECT_UPDATE_DEFENSE)
	e5:SetCondition(Maximum.centerCon)
	e5:SetValue(-1000000)
	c:RegisterEffect(e5)
end
--that function check if you can maximum summon the monster and its other part(s)
function Maximum.Condition(mats)
	local ct=#mats
	return function(e,c,og)
		if c==nil then return true end
		local tp=c:GetControler()
		if not c:IsCanBeSpecialSummoned(e,SUMMON_TYPE_MAXIMUM,tp,false,false,POS_FACEUP_ATTACK) then return false end
		local g=nil
		if og then
			g=og:Filter(Card.IsLocation,nil,LOCATION_HAND)
		else
			g=Duel.GetFieldGroup(tp,LOCATION_HAND,0)
		end
		return Duel.GetMZoneCount(tp,Duel.GetFieldGroup(tp,LOCATION_MZONE,0))>=3 and aux.SelectUnselectGroup(g,e,tp,ct,ct,Maximum.spcheck(mats),0)
	end
end
function Maximum.spcheck(filters)
	return function(sg,e,tp,mg)
		for _,filter in ipairs(filters) do
			if not sg:IsExists(filter,1,nil) then return false end
		end
		return true
	end
end
--operation that do the maximum summon
function Maximum.Operation(mats)
	local ct=#mats
	return function(e,tp,eg,ep,ev,re,r,rp,c,sg,og)
		if c==nil then return true end
		local tp=c:GetControler()
		local g=nil
		if og then
			g=og:Filter(Card.IsLocation,nil,LOCATION_HAND)
		else
			g=Duel.GetFieldGroup(tp,LOCATION_HAND,0)
		end
		--select side monsters
		local tg=aux.SelectUnselectGroup(g,e,tp,ct,ct,Maximum.spcheck(mats),1,tp,HINTMSG_SPSUMMON,nil,nil,false)
		if #tg==0 then return end
		--adding the "maximum mode" flag
		--center
		c:RegisterFlagEffect(FLAG_MAXIMUM_CENTER,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD,0,1)

		--side
		for tc in aux.Next(tg) do
			tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE,RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD,0,1)
			tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE_RELATION+c:GetCardID(),RESET_EVENT+RESETS_STANDARD-RESET_TOFIELD-RESET_TOGRAVE-RESET_LEAVE,0,1)
		end
		g=Duel.GetFieldGroup(tp,LOCATION_MZONE,0)
		Duel.SendtoGrave(g,REASON_RULE)
		Duel.MoveToField(c,tp,tp,LOCATION_MZONE,POS_FACEUP_ATTACK,true)
		for tc in aux.Next(tg) do
			Duel.MoveToField(tc,tp,tp,LOCATION_MZONE,POS_FACEUP_ATTACK,true)
		end

		c:RegisterFlagEffect(FLAG_MAXIMUM_CENTER_PREONFIELD,RESET_EVENT+RESETS_STANDARD-RESET_TOGRAVE-RESET_LEAVE,0,1)
		for tc in aux.Next(tg) do
			tc:RegisterFlagEffect(FLAG_MAXIMUM_SIDE_PREONFIELD,RESET_EVENT+RESETS_STANDARD-RESET_TOGRAVE-RESET_LEAVE,0,1)
		end
	end
end
function Maximum.centerCon(e)
	return e:GetHandler():IsMaximumModeCenter()
end
--function that return if the card is in Maximum Mode or not
function Card.IsMaximumMode(c)
	return c:IsMaximumModeCenter() or c:IsMaximumModeSide()
end
function Card.IsMaximumModeCenter(c)
	return c:HasFlagEffect(FLAG_MAXIMUM_CENTER)
end
function Card.IsMaximumModeLeft(c)
	local m=c:GetMetatable(true)
	if not m then return false end
	return m.MaximumSide=="Left"
end
function Card.IsMaximumModeRight(c)
	local m=c:GetMetatable(true)
	if not m then return false end
	return m.MaximumSide=="Right"
end
function Card.IsMaximumModeSide(c)
	return c:HasFlagEffect(FLAG_MAXIMUM_SIDE)
end
function Card.IsNotMaximumModeSide(c)
	return not c:HasFlagEffect(FLAG_MAXIMUM_SIDE)
end
function Card.WasMaximumModeCenter(c)
	return c:HasFlagEffect(FLAG_MAXIMUM_CENTER_PREONFIELD)
end
function Card.WasMaximumModeSide(c)
	return c:HasFlagEffect(FLAG_MAXIMUM_SIDE_PREONFIELD)
end
function Card.WasMaximumMode(c)
	return c:HasFlagEffect(FLAG_MAXIMUM_SIDE_PREONFIELD) or c:HasFlagEffect(FLAG_MAXIMUM_CENTER_PREONFIELD)
end
--that function add the effect that change the Original atk of the Maximum monster
function Card.AddMaximumAtkHandler(c)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_SINGLE_RANGE+EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCondition(function(e) return e:GetHandler():IsMaximumMode() end)
	e1:SetCode(EFFECT_SET_BASE_ATTACK)
	e1:SetValue(c:GetMaximumAttack())
	c:RegisterEffect(e1)
end
--function that return the value of the "maximum atk" of the monster
function Card.GetMaximumAttack(c)
	local m=c:GetMetatable(false)
	if not m then return 0 end
	return m.MaximumAttack
end
--function that provide effects of the center piece to the side (mainly used for protection effects)
function Card.AddCenterToSideEffectHandler(c,eff)
	--grant effect to center
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(LOCATION_MZONE,0)
	e1:SetCondition(Maximum.centerCon)
	e1:SetTarget(Maximum.eftg)
	e1:SetLabelObject(eff)
	c:RegisterEffect(e1)
end
function Maximum.eftg(e,c)
	return c:IsType(TYPE_EFFECT) and c:IsMaximumModeSide()
end
--function to add everything related to Left/Right Maximum Monster behaviour
--c=card to register
function Card.AddSideMaximumHandler(c,eff)
	--change atk
	local baseeff=Effect.CreateEffect(c)
	baseeff:SetType(EFFECT_TYPE_SINGLE)
	baseeff:SetProperty(EFFECT_FLAG_SINGLE_RANGE+EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	baseeff:SetRange(LOCATION_MZONE)
	baseeff:SetCondition(Maximum.sideCon)

	local e1=baseeff:Clone()
	e1:SetCode(EFFECT_SET_BASE_ATTACK)
	e1:SetValue(Maximum.maxCenterVal(Card.GetMaximumAttack))
	c:RegisterEffect(e1)

	local e0=baseeff:Clone()
	e0:SetCode(EFFECT_SET_ATTACK_FINAL)
	e0:SetValue(Maximum.maxCenterVal(Card.GetAttack))
	c:RegisterEffect(e0)

	--change level
	local e2=baseeff:Clone()
	e2:SetCode(EFFECT_CHANGE_LEVEL)
	e2:SetValue(Maximum.maxCenterVal(Card.GetLevel))
	c:RegisterEffect(e2)
	--change name
	local e3=baseeff:Clone()
	e3:SetCode(EFFECT_CHANGE_CODE)
	e3:SetValue(Maximum.maxCenterVal(Card.GetCode))
	c:RegisterEffect(e3)
	--change Race
	local e4=baseeff:Clone()
	e4:SetCode(EFFECT_CHANGE_RACE)
	e4:SetValue(Maximum.maxCenterVal(Card.GetRace))
	c:RegisterEffect(e4)
	--change attribute
	local e5=baseeff:Clone()
	e5:SetCode(EFFECT_CHANGE_ATTRIBUTE)
	e5:SetValue(Maximum.maxCenterVal(Card.GetAttribute))
	c:RegisterEffect(e5)
	--grant effect to center
	local e6=Effect.CreateEffect(c)
	e6:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
	e6:SetRange(LOCATION_MZONE)
	e6:SetTargetRange(LOCATION_MZONE,0)
	e6:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e6:SetCondition(Maximum.sideCon)
	e6:SetTarget(Maximum.eftgMax)
	e6:SetLabelObject(eff)
	c:RegisterEffect(e6)

	--cannot be battle target
	local e7=baseeff:Clone()
	e7:SetCode(EFFECT_CANNOT_BE_BATTLE_TARGET)
	e7:SetValue(aux.imval1)
	c:RegisterEffect(e7)

	--cannot be changed to def
	local e8=baseeff:Clone()
	e8:SetCode(EFFECT_CANNOT_CHANGE_POSITION)
	c:RegisterEffect(e8)
	local e8=baseeff:Clone()
	e8:SetCode(EFFECT_CANNOT_CHANGE_POS_E)
	c:RegisterEffect(e8)

	--cannot be tributed for a tribute summon
	local e10=Effect.CreateEffect(c)
	e10:SetType(EFFECT_TYPE_SINGLE)
	e10:SetCode(EFFECT_UNRELEASABLE_SUM)
	e10:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e10:SetCondition(Maximum.sideCon)
	e10:SetValue(1)
	c:RegisterEffect(e10)
	--cannot declare attack
	local e11=Effect.CreateEffect(c)
	e11:SetType(EFFECT_TYPE_SINGLE)
	e11:SetCode(EFFECT_CANNOT_ATTACK)
	e11:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e11:SetCondition(Maximum.sideCon)
	c:RegisterEffect(e11)

	--cannot activate effect if side piece
	local e12=baseeff:Clone()
	e12:SetCode(EFFECT_CANNOT_TRIGGER)
	c:RegisterEffect(e12)

	--cannot be used as material
	local e13=Effect.CreateEffect(c)
	e13:SetType(EFFECT_TYPE_SINGLE)
	e13:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e13:SetCode(EFFECT_CANNOT_BE_MATERIAL)
	e13:SetCondition(Maximum.sideCon)
	e13:SetValue(aux.cannotmatfilter(SUMMON_TYPE_FUSION,SUMMON_TYPE_SYNCHRO,SUMMON_TYPE_XYZ,SUMMON_TYPE_LINK))
	c:RegisterEffect(e13)

	--self destroy
	local e14=Effect.CreateEffect(c)
	e14:SetType(EFFECT_TYPE_SINGLE)
	e14:SetProperty(EFFECT_FLAG_SINGLE_RANGE+EFFECT_FLAG_CANNOT_DISABLE)
	e14:SetRange(LOCATION_MZONE)
	e14:SetCode(EFFECT_SELF_DESTROY)
	e14:SetCondition(Maximum.SelfDestructCondition)
	c:RegisterEffect(e14)

	--makes so it virtually cannot have any DEF
	local e16=Effect.CreateEffect(c)
	e16:SetType(EFFECT_TYPE_SINGLE)
	e16:SetCode(EFFECT_UPDATE_DEFENSE)
	e16:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e16:SetCondition(Maximum.sideCon)
	e16:SetValue(-1000000)
	c:RegisterEffect(e16)

	--cannot be tributed for a cost or a Ritual Summon
	local e17=Effect.CreateEffect(c)
	e17:SetType(EFFECT_TYPE_SINGLE)
	e17:SetCode(EFFECT_UNRELEASABLE_NONSUM)
	e17:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e17:SetCondition(Maximum.sideCon)
	e17:SetValue(1)
	c:RegisterEffect(e17)

	baseeff:Reset()
end
function Maximum.SelfDestructCondition(e)
	return e:GetHandler():IsMaximumModeSide() and not Duel.IsExistingMatchingCard(Card.IsMaximumModeCenter,e:GetHandlerPlayer(),LOCATION_ONFIELD,0,1,nil)
end
function Maximum.GetMaximumCenter(tp)
	return Duel.GetMatchingGroup(Card.IsMaximumModeCenter,tp,LOCATION_MZONE,0,nil):GetFirst()
end
function Maximum.maxCenterVal(f)
	return function(e,c)
		local tc=Maximum.GetMaximumCenter(e:GetHandlerPlayer())
		return tc and f(tc)
	end
end
function Maximum.eftgMax(e,c)
	return c:IsType(TYPE_EFFECT) and c:IsMaximumMode() and c~=e:GetHandler()
end
function Maximum.sideCon(e)
	local tc=Maximum.GetMaximumCenter(e:GetHandlerPlayer())
	return tc and e:GetHandler():IsMaximumModeSide()
end
--functions to handle counting monsters but without the side Maximum monsters (the L/R max monsters are subtracted from the count)
function Duel.GetMatchingGroupCountRush(f,tp,LOCP1,LOCP2,exclude,...)
	local maxi=Duel.GetMatchingGroupCount(aux.FilterMaximumSideFunction(f,...),tp,LOCP1,LOCP2,exclude)
	return Duel.GetMatchingGroupCount(f,tp,LOCP1,LOCP2,exclude,...)-maxi
end
--function that return only the side monsters
function Auxiliary.FilterMaximumSideFunction(f,...)
	local params={...}
	return function(target)
				return target:IsMaximumModeSide() and f(target,table.unpack(params))
			end
end
--function that exclude L/R Maximum Mode
function Auxiliary.FilterMaximumSideFunctionEx(f,...)
	local params={...}
	return function(target)
				return
				((not target:IsMaximumMode()) or (not (target:IsMaximumMode() and not target:IsMaximumModeCenter())))
				and f(target,table.unpack(params))
			end
end
-- function that return the count of a location P1 et P2 minus the Maximum Side
function Duel.GetFieldGroupCountRush(player, p1, p2)
	return Duel.GetMatchingGroupCount(Card.IsNotMaximumModeSide,player,p1,p2,nil)
end
--Function that returns the same as GetMatchingGroup, but removes L/R Maximum mode monsters from the group
function Duel.GetMatchingGroupRush(f,player,loc1,loc2,exc,...)
	return Duel.GetMatchingGroup(Auxiliary.FilterMaximumSideFunctionEx(f,...),player,loc1,loc2,exc)
end
--function that add every parts of the Maximum Mode monster to the group
function Group.AddMaximumCheck(group)
	local g=group:Clone()
	for tc in aux.Next(group) do
		if tc:IsMaximumMode() then
			local g2=Duel.GetMatchingGroup(Card.IsMaximumMode,tc:GetControler(),LOCATION_MZONE,0,tc)
			g:Merge(g2)
		end
	end
	return g
end
-- summon only in attack
local function summon_pos_target(e,c)
	return c:IsMaximumMode()
end
local function register_spsummon_pos()
	local e1=Effect.GlobalEffect()
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_FORCE_SPSUMMON_POSITION)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetTargetRange(1,1)
	e1:SetTarget(summon_pos_target)
	e1:SetValue(POS_FACEUP_ATTACK)
	Duel.RegisterEffect(e1,0)
	local e2=Effect.GlobalEffect()
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_FORCE_MZONE)
	e2:SetTargetRange(0xff,0xff)
	e2:SetTarget(summon_pos_target)
	e2:SetValue(function(e,c)
					if c:IsMaximumModeCenter() then
						return 0x4
					elseif c:IsMaximumModeLeft() then
						return 0x2
					else return 0x8
					end
				end)
	Duel.RegisterEffect(e2,0)
end
register_spsummon_pos()
Debug.ReloadFieldBegin=(function()
	local old=Debug.ReloadFieldBegin
	return function(...)
			old(...)
			register_spsummon_pos()
		end
	end
)()

--handling for tribute summon (when a Maximum monster is Tributed, its side pieces go at the same place as the center piece for the same reason)
function Maximum.cfilter(c,tp)
	return c:IsReason(REASON_SUMMON) and c:IsPreviousLocation(LOCATION_MZONE) and c:IsPreviousControler(tp) and c:WasMaximumMode()
end
function Maximum.tribcon(e,tp,eg,ep,ev,re,r,rp)
	return eg:IsExists(Maximum.cfilter,1,nil,tp)
end
function Maximum.tribop(e,tp,eg,ep,ev,re,r,rp)
	local c=eg:Filter(Card.WasMaximumMode,nil):GetFirst()
	local g=Duel.GetMatchingGroup(Card.IsMaximumMode,c:GetControler(),LOCATION_MZONE,0,nil)
	Duel.Sendto(g,c:GetDestination(),0)
	for tc in aux.Next(g) do
		tc:SetReason(c:GetReason())
	end
end
--handling for battle destruction (same as above but for battle destruction)
function Maximum.battlecon(e,tp,eg,ep,ev,re,r,rp)
    local c=e:GetHandler()
    return c:IsReason(REASON_BATTLE) and eg:IsContains(c)
end
function Maximum.GetSidePieces(c,tc)
	return c:HasFlagEffect(FLAG_MAXIMUM_SIDE_RELATION+tc:GetCardID())
end
function Maximum.battleop(e,tp,eg,ep,ev,re,r,rp)
	local g=Duel.GetMatchingGroup(Maximum.GetSidePieces,e:GetHandler():GetPreviousControler(),LOCATION_ALL,LOCATION_ALL,nil,e:GetHandler())
	if e:GetHandler():GetDestination()==LOCATION_DECK then
		--We assume that the monsters are placed on the bottom of the Deck. We need to find another way if the monsters should be shuffled into the Deck instead.
		Duel.SendtoDeck(g,nil,SEQ_DECKBOTTOM,REASON_EFFECT)
		Duel.SortDeckbottom(e:GetHandler():GetOwner(),e:GetHandler():GetOwner(),3)
	else
		Duel.Sendto(g,e:GetHandler():GetDestination(),0)
	end
	for tc in aux.Next(g) do
		tc:SetReason(eg:GetFirst():GetReason())
	end
end
`,we=`--tribute
function Auxiliary.AddNormalSummonProcedure(c,ns,opt,min,max,val,desc,f,sumop)
	val = val or SUMMON_TYPE_TRIBUTE
	local e1=Effect.CreateEffect(c)
	if desc then e1:SetDescription(desc) end
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetType(EFFECT_TYPE_SINGLE)
	if ns and opt then
		e1:SetCode(EFFECT_SUMMON_PROC)
	else
		e1:SetCode(EFFECT_LIMIT_SUMMON_PROC)
		local card_metatable=c:GetMetatable()
		if min~=nil and (card_metatable.min_tribute_req==nil or min<card_metatable.min_tribute_req) then
			card_metatable.min_tribute_req=min
		end
		if max~=nil and (card_metatable.max_tribute_req==nil or max>card_metatable.max_tribute_req) then
			card_metatable.max_tribute_req=max
		end
	end
	if ns then
		e1:SetCondition(Auxiliary.NormalSummonCondition1(min,max,f,opt))
		e1:SetTarget(Auxiliary.NormalSummonTarget(min,max,f))
		e1:SetOperation(Auxiliary.NormalSummonOperation(min,max,sumop))
	else
		e1:SetCondition(Auxiliary.NormalSummonCondition2())
	end
	e1:SetValue(val)
	c:RegisterEffect(e1)
	return e1
end
local function maplevel(level)
	if level>=5 and level<=6 then
		return 1
	elseif level>=7 then
		return 2
	end
	return 0
end
function Auxiliary.NormalSummonCondition1(min,max,f,opt)
	return function (e,c,minc,zone,relzone,exeff)
		if c==nil then return true end
		local tp=c:GetControler()
		local mg=Duel.GetTributeGroup(c):Match(Auxiliary.IsZone,nil,relzone,tp)
		if f then
			mg:Match(f,nil,tp)
		end
		local tributes=maplevel(c:GetLevel())
		return (not opt or (tributes>0 and tributes~=max)) and minc<=min and Duel.CheckTribute(c,min,max,mg,tp,zone)
	end
end
function Auxiliary.NormalSummonCondition2()
	return function (e,c,minc,zone,relzone,exeff)
		if c==nil then return true end
		return false
	end
end
function Auxiliary.NormalSummonTarget(min,max,f)
	return function (e,tp,eg,ep,ev,re,r,rp,chk,c,minc,zone,relzone,exeff)
		local mg=Duel.GetTributeGroup(c):Match(Auxiliary.IsZone,nil,relzone,tp)
		if f then
			mg:Match(f,nil,tp)
		end
		local g=Duel.SelectTribute(tp,c,min,max,mg,tp,zone,Duel.IsSummonCancelable())
		if g and #g>0 then
			g:KeepAlive()
			e:SetLabelObject(g)
			return true
		end
		return false
	end
end
function Auxiliary.NormalSummonOperation(min,max,sumop)
	return function (e,tp,eg,ep,ev,re,r,rp,c,minc,zone,relzone,exeff)
		local g=e:GetLabelObject()
		c:SetMaterial(g)
		Duel.Release(g,REASON_SUMMON+REASON_MATERIAL)
		if sumop then
			sumop(g:Clone(),e,tp,eg,ep,ev,re,r,rp,c,minc,zone,relzone,exeff)
		end
		g:DeleteGroup()
	end
end
--add normal set
function Auxiliary.AddNormalSetProcedure(c,ns,opt,min,max,val,desc,f,sumop)
	val = val or SUMMON_TYPE_TRIBUTE
	local e1=Effect.CreateEffect(c)
	if desc then e1:SetDescription(desc) end
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetType(EFFECT_TYPE_SINGLE)
	if ns and opt then
		e1:SetCode(EFFECT_SET_PROC)
	else
		e1:SetCode(EFFECT_LIMIT_SET_PROC)
		local card_metatable=c:GetMetatable()
		if min~=nil and (card_metatable.min_tribute_req==nil or min<card_metatable.min_tribute_req) then
			card_metatable.min_tribute_req=min
		end
		if max~=nil and (card_metatable.max_tribute_req==nil or max>card_metatable.max_tribute_req) then
			card_metatable.max_tribute_req=max
		end
	end
	if ns then
		e1:SetCondition(Auxiliary.NormalSetCondition1(min,max,f))
		e1:SetTarget(Auxiliary.NormalSetTarget(min,max,f))
		e1:SetOperation(Auxiliary.NormalSetOperation(min,max,sumop))
	else
		e1:SetCondition(Auxiliary.NormalSetCondition2())
	end
	e1:SetValue(val)
	c:RegisterEffect(e1)
	return e1
end
function Auxiliary.NormalSetCondition1(min,max,f,opt)
	return function (e,c,minc,zone,relzone,exeff)
		if c==nil then return true end
		local tp=c:GetControler()
		local mg=Duel.GetTributeGroup(c):Match(Auxiliary.IsZone,nil,relzone,tp)
		if f then
			mg:Match(f,nil,tp)
		end
		local tributes=maplevel(c:GetLevel())
		return (not opt or (tributes>0 and tributes~=max)) and minc<=min and Duel.CheckTribute(c,min,max,mg,tp,zone)
	end
end
function Auxiliary.NormalSetCondition2()
	return function (e,c,minc,zone,relzone,exeff)
		if c==nil then return true end
		return false
	end
end
function Auxiliary.NormalSetTarget(min,max,f)
	return function (e,tp,eg,ep,ev,re,r,rp,chk,c,minc,zone,relzone,exeff)
		local mg=Duel.GetTributeGroup(c):Match(Auxiliary.IsZone,nil,relzone,tp)
		if f then
			mg:Match(f,nil,tp)
		end
		local g=Duel.SelectTribute(tp,c,min,max,mg,tp,zone,Duel.IsSummonCancelable())
		if g and #g>0 then
			g:KeepAlive()
			e:SetLabelObject(g)
			return true
		end
		return false
	end
end
function Auxiliary.NormalSetOperation(min,max,sumop)
	return function (e,tp,eg,ep,ev,re,r,rp,c,minc,zone,relzone,exeff)
		local g=e:GetLabelObject()
		c:SetMaterial(g)
		Duel.Release(g,REASON_SUMMON+REASON_MATERIAL)
		if sumop then
			sumop(g:Clone(),e,tp,eg,ep,ev,re,r,rp,c,minc,zone,relzone,exeff)
		end
		g:DeleteGroup()
	end
end
`,ze=`if not aux.PendulumProcedure then
	aux.PendulumProcedure = {}
	Pendulum = aux.PendulumProcedure
end
if not Pendulum then
	Pendulum = aux.PendulumProcedure
end
--add procedure to Pendulum monster, also allows registeration of activation effect
Pendulum.AddProcedure = aux.FunctionWithNamedArgs(
function(c,reg,desc)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	if desc then
		e1:SetDescription(desc)
	else
		e1:SetDescription(1163)
	end
	e1:SetCode(EFFECT_SPSUMMON_PROC_G)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetRange(LOCATION_PZONE)
	e1:SetCondition(Pendulum.Condition())
	e1:SetOperation(Pendulum.Operation())
	e1:SetValue(SUMMON_TYPE_PENDULUM)
	c:RegisterEffect(e1)
	--register by default
	if reg==nil or reg then
		local e2=Effect.CreateEffect(c)
		e2:SetDescription(1160)
		e2:SetType(EFFECT_TYPE_ACTIVATE)
		e2:SetCode(EVENT_FREE_CHAIN)
		e2:SetRange(LOCATION_HAND)
		c:RegisterEffect(e2)
	end
end,"handler","register","desc")
function Pendulum.Filter(c,e,tp,lscale,rscale,lvchk)
	if lscale>rscale then lscale,rscale=rscale,lscale end
	local lv=0
	if c.pendulum_level then
		lv=c.pendulum_level
	else
		lv=c:GetLevel()
	end
	return (c:IsLocation(LOCATION_HAND) or (c:IsFaceup() and c:IsType(TYPE_PENDULUM)))
		and (lvchk or (lv>lscale and lv<rscale) or c:IsHasEffect(511004423)) and c:IsCanBeSpecialSummoned(e,SUMMON_TYPE_PENDULUM,tp,false,false)
		and not c:IsForbidden()
end
function Pendulum.Condition()
	return	function(e,c,inchain,re,rp)
				if c==nil then return true end
				local tp=c:GetControler()
				local rpz=Duel.GetFieldCard(tp,LOCATION_PZONE,1)
				if rpz==nil or c==rpz or (not inchain and Duel.GetFlagEffect(tp,10000000)>0) then return false end
				local lscale=c:GetLeftScale()
				local rscale=rpz:GetRightScale()
				local loc=0
				if Duel.GetLocationCount(tp,LOCATION_MZONE)>0 then loc=loc+LOCATION_HAND end
				if Duel.GetLocationCountFromEx(tp,tp,nil,TYPE_PENDULUM)>0 then loc=loc+LOCATION_EXTRA end
				if loc==0 then return false end
				local g=nil
				if og then
					g=og:Filter(Card.IsLocation,nil,loc)
				else
					g=Duel.GetFieldGroup(tp,loc,0)
				end
				return g:IsExists(Pendulum.Filter,1,nil,e,tp,lscale,rscale,c:IsHasEffect(511007000) and rpz:IsHasEffect(511007000))
			end
end
function Pendulum.Operation()
	return	function(e,tp,eg,ep,ev,re,r,rp,c,sg,inchain)
				local rpz=Duel.GetFieldCard(tp,LOCATION_PZONE,1)
				local lscale=c:GetLeftScale()
				local rscale=rpz:GetRightScale()
				local ft1=Duel.GetLocationCount(tp,LOCATION_MZONE)
				local ft2=Duel.GetLocationCountFromEx(tp,tp,nil,TYPE_PENDULUM)
				local ft=Duel.GetUsableMZoneCount(tp)
				if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then
					if ft1>0 then ft1=1 end
					if ft2>0 then ft2=1 end
					ft=1
				end
				local loc=0
				if ft1>0 then loc=loc+LOCATION_HAND end
				if ft2>0 then loc=loc+LOCATION_EXTRA end
				local tg=nil
				if og then
					tg=og:Filter(Card.IsLocation,nil,loc):Match(Pendulum.Filter,nil,e,tp,lscale,rscale,c:IsHasEffect(511007000) and rpz:IsHasEffect(511007000))
				else
					tg=Duel.GetMatchingGroup(Pendulum.Filter,tp,loc,0,nil,e,tp,lscale,rscale,c:IsHasEffect(511007000) and rpz:IsHasEffect(511007000))
				end
				ft1=math.min(ft1,tg:FilterCount(Card.IsLocation,nil,LOCATION_HAND))
				ft2=math.min(ft2,tg:FilterCount(Card.IsLocation,nil,LOCATION_EXTRA))
				ft2=math.min(ft2,aux.CheckSummonGate(tp) or ft2)
				while true do
					local ct1=tg:FilterCount(Card.IsLocation,nil,LOCATION_HAND)
					local ct2=tg:FilterCount(Card.IsLocation,nil,LOCATION_EXTRA)
					local ct=ft
					if ct1>ft1 then ct=math.min(ct,ft1) end
					if ct2>ft2 then ct=math.min(ct,ft2) end
					local loc=0
					if ft1>0 then loc=loc+LOCATION_HAND end
					if ft2>0 then loc=loc+LOCATION_EXTRA end
					local g=tg:Filter(Card.IsLocation,sg,loc)
					if #g==0 or ft==0 then break end
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
					local tc=Group.SelectUnselect(g,sg,tp,#sg>0,Duel.IsSummonCancelable())
					if not tc then break end
					if sg:IsContains(tc) then
						sg:RemoveCard(tc)
						if tc:IsLocation(LOCATION_HAND) then
							ft1=ft1+1
						else
							ft2=ft2+1
						end
						ft=ft+1
					else
						sg:AddCard(tc)
						if c:IsHasEffect(511007000)~=nil or rpz:IsHasEffect(511007000)~=nil then
							if not Pendulum.Filter(tc,e,tp,lscale,rscale) then
								local pg=sg:Filter(aux.TRUE,tc)
								local ct0,ct3,ct4=#pg,pg:FilterCount(Card.IsLocation,nil,LOCATION_HAND),pg:FilterCount(Card.IsLocation,nil,LOCATION_EXTRA)
								sg:Sub(pg)
								ft1=ft1+ct3
								ft2=ft2+ct4
								ft=ft+ct0
							else
								local pg=sg:Filter(aux.NOT(Pendulum.Filter),nil,e,tp,lscale,rscale)
								sg:Sub(pg)
								if #pg>0 then
									if pg:GetFirst():IsLocation(LOCATION_HAND) then
										ft1=ft1+1
									else
										ft2=ft2+1
									end
									ft=ft+1
								end
							end
						end
						if tc:IsLocation(LOCATION_HAND) then
							ft1=ft1-1
						else
							ft2=ft2-1
						end
						ft=ft-1
					end
				end
				if #sg>0 then
					if not inchain then
						Duel.RegisterFlagEffect(tp,10000000,RESET_PHASE+PHASE_END+RESET_SELF_TURN,0,1)
					end
					Duel.HintSelection(Group.FromCards(c),true)
					Duel.HintSelection(Group.FromCards(rpz),true)
				end
			end
end
function Pendulum.PlayerCanGainAdditionalPendulumSummon(player,effect_flag)
	return not (Duel.HasFlagEffect(player,CARD_ZEFRAATH) or Duel.HasFlagEffect(player,effect_flag)) and Duel.IsTurnPlayer(player) and not Duel.IsPhase(PHASE_END)
end
function Pendulum.GrantAdditionalPendulumSummon(handler,pendulum_filter,player,pendulum_location,hint_description,effect_description,owner_card_id,reset,reset_count)
	if not Pendulum.PlayerCanGainAdditionalPendulumSummon(player,owner_card_id) then return end
	reset=reset or RESET_PHASE|PHASE_END
	reset_count=reset_count or 1
	aux.RegisterClientHint(handler,0,player,1,0,hint_description,reset,reset_count)
	local flag_id=owner_card_id==CARD_ZEFRAATH and owner_card_id+1 or owner_card_id
	Duel.RegisterFlagEffect(player,flag_id,reset,0,reset_count)
	---Create an extra Pendulum Summon effect
	local extra_pendulum_effect=Pendulum.CreateAdditionalPendulumSummonEffect(handler,pendulum_filter,pendulum_location,effect_description,owner_card_id,reset,reset_count)
	--Grant the above effect to cards in your Pendulum Zones
	local e1=Effect.CreateEffect(handler)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
	e1:SetTargetRange(LOCATION_SZONE,0)
	e1:SetTarget(function(e,c) return c:IsLocation(LOCATION_PZONE) end)
	e1:SetLabelObject(extra_pendulum_effect)
	e1:SetReset(reset,reset_count)
	Duel.RegisterEffect(e1,player)
	if pendulum_location&LOCATION_EXTRA==0 then return end
	--Create an equivalent effect for "Harmonic Oscillation"
	local harmonic_effect=Pendulum.CreateHarmonicOscillationEffect(handler,pendulum_filter,effect_description,owner_card_id)
	--Grant the above effect to cards in your opponent's Pendulum Zones
	local e2=e1:Clone()
	e2:SetTargetRange(0,LOCATION_SZONE)
	e2:SetLabelObject(harmonic_effect)
	Duel.RegisterEffect(e2,player)
end
function Pendulum.CreateAdditionalPendulumSummonEffect(handler,pendulum_filter,pendulum_location,effect_description,owner_card_id,reset,reset_count)
	pendulum_filter=pendulum_filter or aux.TRUE
	pendulum_location=pendulum_location or LOCATION_HAND|LOCATION_EXTRA
	effect_description=effect_description or 1163
	reset=reset or RESET_PHASE|PHASE_END
	reset_count=reset_count or 1
	
	local function AdditionalPendulumSummonCondition(pendulum_filter,pendulum_location)
		return function(e,c,inchain,re,rp)
			if c==nil then return true end
			if inchain then return false end
			local tp=c:GetControler()
			if Duel.HasFlagEffect(tp,CARD_ZEFRAATH) then return false end
			local available_zones_count=0
			if pendulum_location&LOCATION_HAND>0 then available_zones_count=Duel.GetLocationCount(tp,LOCATION_MZONE) end
			if pendulum_location&LOCATION_EXTRA>0 then available_zones_count=available_zones_count+Duel.GetLocationCountFromEx(tp) end
			if available_zones_count==0 then return false end
			local right_scale_card=Duel.GetFieldCard(tp,LOCATION_PZONE,1)
			if right_scale_card==nil or c==right_scale_card then return false end
			local left_scale=c:GetLeftScale()
			local right_scale=right_scale_card:GetRightScale()
			if left_scale>right_scale then left_scale,right_scale=right_scale,left_scale end
			return Duel.IsExistingMatchingCard(aux.AND(Pendulum.Filter,pendulum_filter),tp,pendulum_location,0,1,nil,e,tp,left_scale,right_scale)
		end
	end
	local function AdditionalPendulumSummonOperation(pendulum_filter,pendulum_location,owner_card_id)
		return function(e,tp,eg,ep,ev,re,r,rp,c,sg,inchain)
			local right_scale_card=Duel.GetFieldCard(tp,LOCATION_PZONE,1)
			local left_scale=c:GetLeftScale()
			local right_scale=right_scale_card:GetRightScale()
			if left_scale>right_scale then left_scale,right_scale=right_scale,left_scale end
			local mmz_count=0
			local emz_count=0
			if pendulum_location&LOCATION_HAND>0 then mmz_count=Duel.GetLocationCount(tp,LOCATION_MZONE) end
			if pendulum_location&LOCATION_EXTRA>0 then emz_count=Duel.GetLocationCountFromEx(tp) end
			local usable_mzone_count=Duel.GetUsableMZoneCount(tp)
			if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then
				if mmz_count>0 then mmz_count=1 end
				if emz_count>0 then emz_count=1 end
				usable_mzone_count=1
			end
			local available_summon_group=Duel.GetMatchingGroup(aux.AND(Pendulum.Filter,pendulum_filter),tp,pendulum_location,0,nil,e,tp,left_scale,right_scale)
			mmz_count=math.min(mmz_count,available_summon_group:FilterCount(Card.IsLocation,nil,LOCATION_HAND))
			emz_count=math.min(emz_count,available_summon_group:FilterCount(Card.IsLocation,nil,LOCATION_EXTRA))
			emz_count=math.min(emz_count,aux.CheckSummonGate(tp) or emz_count)
			while true do
				if usable_mzone_count==0 then break end
				local temp_location=0
				if mmz_count>0 then temp_location=temp_location|LOCATION_HAND end
				if emz_count>0 then temp_location=temp_location|LOCATION_EXTRA end
				local remaining_summon_group=available_summon_group:Filter(Card.IsLocation,sg,temp_location)
				if #remaining_summon_group==0 then break end
				Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
				local sc=Group.SelectUnselect(remaining_summon_group,sg,tp,#sg>0,Duel.IsSummonCancelable())
				if not sc then break end
				if sg:IsContains(sc) then
					sg:RemoveCard(sc)
					if sc:IsLocation(LOCATION_HAND) then
						mmz_count=mmz_count+1
					else
						emz_count=emz_count+1
					end
					usable_mzone_count=usable_mzone_count+1
				else
					sg:AddCard(sc)
					if sc:IsLocation(LOCATION_HAND) then
						mmz_count=mmz_count-1
					else
						emz_count=emz_count-1
					end
					usable_mzone_count=usable_mzone_count-1
				end
			end
			if #sg>0 then
				Duel.RegisterFlagEffect(tp,CARD_ZEFRAATH,RESET_PHASE|PHASE_END,0,1)
				Duel.Hint(HINT_CARD,0,owner_card_id)
				Duel.HintSelection(c)
				Duel.HintSelection(right_scale_card)
			end
		end
	end
	
	--This turn, you can conduct 1 Pendulum Summon of a monster(s) in addition to your Pendulum Summon (you can only gain this effect once per turn)
	local e1=Effect.CreateEffect(handler)
	e1:SetDescription(effect_description)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetCode(EFFECT_SPSUMMON_PROC_G)
	e1:SetRange(LOCATION_PZONE)
	e1:SetCondition(AdditionalPendulumSummonCondition(pendulum_filter,pendulum_location))
	e1:SetOperation(AdditionalPendulumSummonOperation(pendulum_filter,pendulum_location,owner_card_id))
	e1:SetValue(SUMMON_TYPE_PENDULUM)
	e1:SetReset(reset,reset_count)
	return e1
end
function Pendulum.CreateHarmonicOscillationEffect(handler,pendulum_filter,effect_description,owner_card_id,pendulum_flag)
	pendulum_filter=pendulum_filter or aux.TRUE
	pendulum_flag=pendulum_flag or CARD_ZEFRAATH
	effect_description=effect_description or aux.Stringid(CARD_HARMONIC_OSCILLATION,2)
	
	local function HarmonicOscillationCondition(pendulum_flag,pendulum_filter)
		return function(e,c,inchain,re,rp)
			if c==nil then return true end
			local tp=e:GetOwnerPlayer()
			if Duel.GetLocationCountFromEx(tp)<=0 or (inchain and tp==1-rp) or (not inchain and Duel.HasFlagEffect(tp,pendulum_flag)) or (inchain and pendulum_flag~=10000000) then return false end
			local right_scale_card=Duel.GetFieldCard(1-tp,LOCATION_PZONE,1)
			if right_scale_card==nil or not c:HasFlagEffect(CARD_HARMONIC_OSCILLATION) or not right_scale_card:HasFlagEffect(CARD_HARMONIC_OSCILLATION)
				or c:GetFlagEffectLabel(CARD_HARMONIC_OSCILLATION)~=right_scale_card:GetFlagEffectLabel(CARD_HARMONIC_OSCILLATION) then return false end
			local left_scale=c:GetLeftScale()
			local right_scale=right_scale_card:GetRightScale()
			if left_scale>right_scale then left_scale,right_scale=right_scale,left_scale end
			return Duel.IsExistingMatchingCard(aux.AND(Pendulum.Filter,pendulum_filter),tp,LOCATION_EXTRA,0,1,nil,e,tp,left_scale,right_scale)
		end
	end
	local function HarmonicOscillationOperation(pendulum_flag,pendulum_filter,owner_card_id)
		return function(e,tp,eg,ep,ev,re,r,rp,c,sg,inchain)
			local tp=e:GetOwnerPlayer()
			local right_scale_card=Duel.GetFieldCard(1-tp,LOCATION_PZONE,1)
			local left_scale=c:GetLeftScale()
			local right_scale=right_scale_card:GetRightScale()
			if left_scale>right_scale then left_scale,right_scale=right_scale,left_scale end
			local ft=Duel.GetLocationCountFromEx(tp)
			if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then ft=1 end
			ft=math.min(ft,aux.CheckSummonGate(tp) or ft)
			Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
			local g=Duel.SelectMatchingCard(tp,aux.AND(Pendulum.Filter,pendulum_filter),tp,LOCATION_EXTRA,0,Duel.IsSummonCancelable() and 0 or 1,ft,nil,e,tp,left_scale,right_scale)
			if g then
				sg:Merge(g)
			end
			if #sg>0 then
				if not inchain then
					Duel.RegisterFlagEffect(tp,pendulum_flag,RESET_PHASE|PHASE_END,0,1)
				end
				if pendulum_flag~=10000000 then
					Duel.Hint(HINT_CARD,0,owner_card_id)
				end
				Duel.Hint(HINT_CARD,0,CARD_HARMONIC_OSCILLATION)
				Duel.HintSelection(c)
				Duel.HintSelection(right_scale_card)
			end
		end
	end
	
	--While both targets are in their Pendulum Zones, you can Pendulum Summon using their Pendulum Scales this turn, but only from the Extra Deck
	local e1=Effect.CreateEffect(handler)
	e1:SetDescription(effect_description)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_BOTH_SIDE)
	e1:SetCode(EFFECT_SPSUMMON_PROC_G)
	e1:SetRange(LOCATION_PZONE)
	e1:SetCondition(HarmonicOscillationCondition(pendulum_flag,pendulum_filter))
	e1:SetOperation(HarmonicOscillationOperation(pendulum_flag,pendulum_filter,owner_card_id))
	e1:SetValue(SUMMON_TYPE_PENDULUM)
	e1:SetReset(RESETS_STANDARD_PHASE_END)
	--Reset the above effect if the right Pendulum Scale leaves the field
	local e2=Effect.CreateEffect(handler)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
	e2:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e2:SetCode(EVENT_LEAVE_FIELD_P)
	e2:SetRange(LOCATION_PZONE)
	e2:SetOperation(function() if e1 then e1:Reset() end end)
	e2:SetReset(RESETS_STANDARD_PHASE_END)
	return e1,e2
end`,Xe=`
--add procedure to persistent traps
function Auxiliary.AddPersistentProcedure(c,p,f,category,property,hint1,hint2,con,cost,tg,op,anypos)
	--Note: p==0 is check persistent trap controler, p==1 for opponent's, PLAYER_ALL for both player's monsters
	--anypos is check for face-up/any
	--Activate
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(1068)
	if category then
		e1:SetCategory(category)
	end
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	if hint1 or hint2 then
		if hint1==hint2 then
			e1:SetHintTiming(hint1)
		elseif hint1 and not hint2 then
			e1:SetHintTiming(hint1,0)
		elseif hint2 and not hint1 then
			e1:SetHintTiming(0,hint2)
		else
			e1:SetHintTiming(hint1,hint2)
		end
	end
	if property then
		e1:SetProperty(EFFECT_FLAG_CARD_TARGET+property)
	else
		e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	end
	if con then
		e1:SetCondition(con)
	end
	if cost then
		e1:SetCost(cost)
	end
	e1:SetTarget(Auxiliary.PersistentTarget(tg,p,f))
	e1:SetOperation(op)
	c:RegisterEffect(e1)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e2:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e2:SetRange(LOCATION_SZONE)
	e2:SetCode(EVENT_CHAIN_SOLVED)
	e2:SetLabelObject(e1)
	e2:SetCondition(Auxiliary.PersistentTgCon)
	e2:SetOperation(Auxiliary.PersistentTgOp(anypos))
	c:RegisterEffect(e2)
end
function Auxiliary.PersistentFilter(c,p,f,e,tp,tg,eg,ep,ev,re,r,rp)
	return (p==PLAYER_ALL or c:IsControler(p)) and (not f or f(c,e,tp)) and (not tg or tg(e,tp,eg,ep,ev,re,r,rp,c,0))
end
function Auxiliary.PersistentTarget(tg,p,f)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
				local player=nil
				if p==0 then
					player=tp
				elseif p==1 then
					player=1-tp
				elseif p==PLAYER_ALL or p==nil then
					player=PLAYER_ALL
				end
				if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsFaceup() and Auxiliary.PersistentFilter(chkc,player,f,e,tp) end
				if chk==0 then return Duel.IsExistingTarget(Auxiliary.PersistentFilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,nil,player,f,e,tp,tg,eg,ep,ev,re,r,rp)
					and player~=nil end
				Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_FACEUP)
				local g=Duel.SelectTarget(tp,Auxiliary.PersistentFilter,tp,LOCATION_MZONE,LOCATION_MZONE,1,1,nil,player,f,e,tp)
				if tg then tg(e,tp,eg,ep,ev,re,r,rp,g:GetFirst(),1) end
			end
end
function Auxiliary.PersistentTgCon(e,tp,eg,ep,ev,re,r,rp)
	return re==e:GetLabelObject()
end
function Auxiliary.PersistentTgOp(anypos)
	return function(e,tp,eg,ep,ev,re,r,rp)
			local c=e:GetHandler()
			local tc=Duel.GetChainInfo(ev,CHAININFO_TARGET_CARDS):GetFirst()
			if c:IsRelateToEffect(re) and tc and (anypos or tc:IsFaceup()) and tc:IsRelateToEffect(re) then
				c:SetCardTarget(tc)
				c:CreateRelation(tc,RESET_EVENT+RESETS_STANDARD)
			end
		end
end
function Auxiliary.PersistentTargetFilter(e,c)
	return e:GetHandler():IsHasCardTarget(c)
end
`,We=`if not aux.RitualProcedure then
	aux.RitualProcedure = {}
	Ritual = aux.RitualProcedure
end
if not Ritual then
	Ritual = aux.RitualProcedure
end
function Ritual.GetMatchingFilterFunction(c)
	local mt=c.__index
	if not mt.ritual_matching_function or not mt.ritual_matching_function[c] then
		return aux.TRUE
	end
	return mt.ritual_matching_function[c]
end
function Ritual.CheckMatFilter(matfilter,e,tp,mg,mg2)
	if matfilter then
		if type(matfilter)=="function" then
			mg:Remove(aux.NOT(matfilter),nil,e,tp)
			mg2:Remove(aux.NOT(matfilter),nil,e,tp)
		else
			local f=function(c)
						return not matfilter:IsContains(c)
					end
			mg:Remove(f,nil)
			mg2:Remove(f,nil)
		end
	end
end
--The current total level to match for the monster being summoned, to be used with monsters that can be used as whole tribute
Ritual.SummoningLevel=nil
function Ritual.AddWholeLevelTribute(c,condition)
	local e=Effect.CreateEffect(c)
	e:SetType(EFFECT_TYPE_SINGLE)
	e:SetCode(EFFECT_RITUAL_LEVEL)
	e:SetValue(Ritual.WholeLevelTributeValue(condition))
	c:RegisterEffect(e)
	return e
end
function Ritual.WholeLevelTributeValue(cond)
	return function(e,c)
		local lv=e:GetHandler():GetLevel()
		if cond(c,e) then
			local clv=Ritual.SummoningLevel or c:GetLevel()
			return (lv<<16)|clv
		else return lv end
	end
end
--Ritual Summon
Ritual.CreateProc = aux.FunctionWithNamedArgs(
function(c,_type,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
	--lv can be a function (like GetLevel/GetOriginalLevel), fixed level, if nil it defaults to GetLevel
	if filter and type(filter)=="function" then
		local mt=c.__index
		if not mt.ritual_matching_function then
			mt.ritual_matching_function={}
		end
		mt.ritual_matching_function[c]=filter
	end
	local e1=Effect.CreateEffect(c)
	if desc then
		e1:SetDescription(desc)
	else
		e1:SetDescription(1171)
	end
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetTarget(Ritual.Target(filter,_type,lv,extrafil,extraop,matfilter,stage2,location,forcedselection,specificmatfilter,requirementfunc,sumpos,extratg,self))
	e1:SetOperation(Ritual.Operation(filter,_type,lv,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,self))
	return e1
end,"handler","lvtype","filter","lv","desc","extrafil","extraop","matfilter","stage2","location","forcedselection","customoperation","specificmatfilter","requirementfunc","sumpos","extratg","self")

Ritual.AddProc = aux.FunctionWithNamedArgs(
function(c,_type,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
	local e1=Ritual.CreateProc(c,_type,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
	c:RegisterEffect(e1)
	return e1
end,"handler","lvtype","filter","lv","desc","extrafil","extraop","matfilter","stage2","location","forcedselection","customoperation","specificmatfilter","requirementfunc","sumpos","extratg","self")

local function WrapTableReturn(func)
	if func then
		return function(...)
			return {func(...)}
		end
	end
end
local function MergeForcedSelection(f1,f2)
	if f1==nil or f2==nil then
		return f1 or f2
	end
	return function(...)
		local ret1,ret2=f1(...)
		local repl1,repl2=f2(...)
		return ret1 and repl1,ret2 or repl2
	end
end
function Ritual.Filter(c,filter,_type,e,tp,m,m2,forcedselection,specificmatfilter,lv,requirementfunc,sumpos)
	if not (c:IsOriginalType(TYPE_RITUAL) and c:IsOriginalType(TYPE_MONSTER)) or (filter and not filter(c)) or not c:IsCanBeSpecialSummoned(e,SUMMON_TYPE_RITUAL,tp,false,true,sumpos) then return false end
	local lv=(lv and (type(lv)=="function" and lv(c)) or lv) or c:GetLevel()
	lv=math.max(1,lv)
	Ritual.SummoningLevel=lv
	local mg=m:Filter(Card.IsCanBeRitualMaterial,c,c)
	mg:Merge(m2-c)
	if c.ritual_custom_condition then
		return c:ritual_custom_condition(mg,forcedselection,_type)
	end
	if c.mat_filter then
		mg:Match(c.mat_filter,c,tp)
	end
	if specificmatfilter then
		mg:Match(specificmatfilter,nil,c,mg,tp)
	end
	forcedselection=MergeForcedSelection(c.ritual_custom_check,forcedselection)
	local res=aux.SelectUnselectGroup(mg,e,tp,1,lv,Ritual.Check(c,lv,WrapTableReturn(forcedselection),_type,requirementfunc),0)
	Ritual.SummoningLevel=nil
	return res
end
local function ExtraReleaseFilter(c,tp)
	return c:IsControler(1-tp) and c:IsHasEffect(EFFECT_EXTRA_RELEASE)
end
local function ForceExtraRelease(mg)
	return function(e,tp,g,c)
		return g:Includes(mg)
	end
end
local function GetDefaultSummonFromLocation()
	return Duel.IsDuelType(DUEL_EXTRA_DECK_RITUAL) and LOCATION_EXTRA or LOCATION_HAND
end
Ritual.Target = aux.FunctionWithNamedArgs(
function(filter,_type,lv,extrafil,extraop,matfilter,stage2,location,forcedselection,specificmatfilter,requirementfunc,sumpos,extratg,self)
	location = location or GetDefaultSummonFromLocation()
	sumpos = sumpos or POS_FACEUP
	return	function(e,tp,eg,ep,ev,re,r,rp,chk)
				if chk==0 then
					local mg=Duel.GetRitualMaterial(tp,not requirementfunc)
					local mg2=extrafil and extrafil(e,tp,eg,ep,ev,re,r,rp,chk) or Group.CreateGroup()
					--if an EFFECT_EXTRA_RITUAL_MATERIAL effect has a forcedselection of its own
					--add that forcedselection to the one of the Ritual Spell, if any
					local extra_eff_g=mg:Filter(Card.IsHasEffect,nil,EFFECT_EXTRA_RITUAL_MATERIAL)
					local func=forcedselection
					--if a card controlled by the opponent has EFFECT_EXTRA_RELEASE, then it MUST be
					--used as material
					local extra_mat_g=mg:Filter(ExtraReleaseFilter,nil,tp)
					if #extra_mat_g>0 then
						func=MergeForcedSelection(ForceExtraRelease(extra_mat_g),func)
					end
					if #extra_eff_g>0 then
						local prev_repl_function=nil
						for tmp_c in extra_eff_g:Iter() do
							local effs={tmp_c:IsHasEffect(EFFECT_EXTRA_RITUAL_MATERIAL)}
							for _,eff in ipairs(effs) do
								local repl_function=eff:GetLabelObject()
								if repl_function and prev_repl_function~=repl_function[1] then
									prev_repl_function=repl_function[1]
									func=MergeForcedSelection(func,repl_function[1])
								end
							end
						end
					end
					Ritual.CheckMatFilter(matfilter,e,tp,mg,mg2)
					return Duel.IsExistingMatchingCard(Ritual.Filter,tp,location,0,1,nil,filter,_type,e,tp,mg,mg2,func,specificmatfilter,lv,requirementfunc,sumpos)
				end
				if extratg then extratg(e,tp,eg,ep,ev,re,r,rp,chk) end
				Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,location)
			end
end,"filter","lvtype","lv","extrafil","extraop","matfilter","stage2","location","forcedselection","specificmatfilter","requirementfunc","sumpos","extratg","self")

function Auxiliary.RitualCheckAdditionalLevel(c,rc)
	local raw_level=c:GetRitualLevel(rc)
	local lv1=raw_level&0xffff
	local lv2=raw_level>>16
	if lv2>0 then
		return math.min(lv1,lv2)
	else
		return lv1
	end
end
function Ritual.Check(sc,lv,forcedselection,_type,requirementfunc)
	local chk
	if _type==RITPROC_EQUAL then
		chk=function(g) return g:GetSum(requirementfunc or Auxiliary.RitualCheckAdditionalLevel,sc)<=lv end
	else
		chk=function(g,c) return g:GetSum(requirementfunc or Auxiliary.RitualCheckAdditionalLevel,sc) - (requirementfunc or Auxiliary.RitualCheckAdditionalLevel)(c,sc)<=lv end
	end
	return function(sg,e,tp,mg,c)
		local res=chk(sg,c)
		if not res then return false,true end
		local stop=false
		if forcedselection then
			local ret=forcedselection(e,tp,sg,sc)
			res=ret[1]
			stop=ret[2] or stop
		end
		if res and not stop then
			if _type==RITPROC_EQUAL then
				res=sg:CheckWithSumEqual(requirementfunc or Card.GetRitualLevel,lv,#sg,#sg,sc)
			else
				Duel.SetSelectedCard(sg)
				res=sg:CheckWithSumGreater(requirementfunc or Card.GetRitualLevel,lv,sc)
			end
			local stop=false
			res=res and (sc:IsLocation(LOCATION_EXTRA) and Duel.GetLocationCountFromEx(tp,tp,sg,sc) or Duel.GetMZoneCount(tp,sg,tp))>0
		end
		return res,stop
	end
end
function Ritual.Finishcon(sc,lv,forcedselection,requirementfunc,_type)
	return function(sg,e,tp,mg)
		if forcedselection then
			local ret=forcedselection(e,tp,sg,sc)
			if not ret[1] then return false end
		end
		if _type==RITPROC_EQUAL then
			return sg:CheckWithSumEqual(requirementfunc or Card.GetRitualLevel,lv,#sg,#sg,sc)
		else
			Duel.SetSelectedCard(sg)
			return sg:CheckWithSumGreater(requirementfunc or Card.GetRitualLevel,lv,sc)
		end
	end
end

Ritual.Operation = aux.FunctionWithNamedArgs(
function(filter,_type,lv,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,self)
	location = location or GetDefaultSummonFromLocation()
	sumpos = sumpos or POS_FACEUP
	return	function(e,tp,eg,ep,ev,re,r,rp)
				local c=e:GetHandler()
				if self and not c:IsRelateToEffect(e) then return end
				local mg=Duel.GetRitualMaterial(tp,not requirementfunc)
				local mg2=extrafil and extrafil(e,tp,eg,ep,ev,re,r,rp) or Group.CreateGroup()
				--if an EFFECT_EXTRA_RITUAL_MATERIAL effect has a forcedselection of its own
				--add that forcedselection to the one of the Ritual Spell, if any
				local func=forcedselection
				local extra_eff_g=mg:Filter(Card.IsHasEffect,nil,EFFECT_EXTRA_RITUAL_MATERIAL)
				if #extra_eff_g>0 then
					local prev_repl_function=nil
					for tmp_c in extra_eff_g:Iter() do
						local effs={tmp_c:IsHasEffect(EFFECT_EXTRA_RITUAL_MATERIAL)}
						for _,eff in ipairs(effs) do
							local repl_function=eff:GetLabelObject()
							if repl_function and prev_repl_function~=repl_function[1] then
								prev_repl_function=repl_function[1]
								func=MergeForcedSelection(func,repl_function[1])
							end
						end
					end
				end
				--if a card controlled by the opponent has EFFECT_EXTRA_RELEASE, then it MUST be
				--used as material
				local extra_mat_g=mg:Filter(ExtraReleaseFilter,nil,tp)
				if #extra_mat_g>0 then
					func=MergeForcedSelection(ForceExtraRelease(extra_mat_g),func)
				end
				Ritual.CheckMatFilter(matfilter,e,tp,mg,mg2)
				local ft=Duel.GetLocationCount(tp,LOCATION_MZONE)
				local tg=Group.CreateGroup()
				if not self then
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
					tg=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(Ritual.Filter),tp,location,0,1,1,nil,filter,_type,e,tp,mg,mg2,func,specificmatfilter,lv,requirementfunc,sumpos)
				elseif Ritual.Filter(c,filter,_type,e,tp,mg,mg2,func,specificmatfilter,lv,requirementfunc,sumpos) and not c:IsHasEffect(EFFECT_NECRO_VALLEY) then
					tg:AddCard(c)
				end
				if #tg>0 then
					local tc=tg:GetFirst()
					local lv=(lv and (type(lv)=="function" and lv(tc)) or lv) or tc:GetLevel()
					lv=math.max(1,lv)
					Ritual.SummoningLevel=lv
					local mat=nil
					mg:Match(Card.IsCanBeRitualMaterial,tc,tc)
					mg:Merge(mg2-tc)
					if specificmatfilter then
						mg:Match(specificmatfilter,nil,tc,mg,tp)
					end
					if tc.ritual_custom_operation then
						tc:ritual_custom_operation(mg,func,_type)
						mat=tc:GetMaterial()
					else
						func=MergeForcedSelection(tc.ritual_custom_check,func)
						if tc.mat_filter then
							mg:Match(tc.mat_filter,tc,tp)
						end
						if ft>0 and not func then
							Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RELEASE)
							if _type==RITPROC_EQUAL then
								mat=mg:SelectWithSumEqual(tp,requirementfunc or Card.GetRitualLevel,lv,1,#mg,tc)
							else
								mat=mg:SelectWithSumGreater(tp,requirementfunc or Card.GetRitualLevel,lv,tc)
							end
						else
							mat=aux.SelectUnselectGroup(mg,e,tp,1,lv,Ritual.Check(tc,lv,WrapTableReturn(func),_type,requirementfunc),1,tp,HINTMSG_RELEASE,Ritual.Finishcon(tc,lv,WrapTableReturn(func),requirementfunc,_type))
						end
					end
					--check if a card from an "once per turn" EFFECT_EXTRA_RITUAL_MATERIAL effect was selected
					local extra_eff_g=mat:Filter(Card.IsHasEffect,nil,EFFECT_EXTRA_RITUAL_MATERIAL)
					for tmp_c in extra_eff_g:Iter() do
						local effs={tmp_c:IsHasEffect(EFFECT_EXTRA_RITUAL_MATERIAL)}
						for _,eff in ipairs(effs) do
							--if eff is OPT and tmp_c is not returned
							--by the Ritual Spell's exrafil
							--then use the count limit and register
							--the flag to turn the extra eff OFF
							--requires the EFFECT_EXTRA_RITUAL_MATERIAL effect
							--to check the flag in its condition
							local _,max_count_limit=eff:GetCountLimit()
							if max_count_limit>0 and not mg2:IsContains(tmp_c) then
								eff:UseCountLimit(tp,1)
								Duel.RegisterFlagEffect(tp,eff:GetHandler():GetCode(),RESET_PHASE+PHASE_END,0,1)
							end
						end
					end
					if not customoperation then
						tc:SetMaterial(mat)
						if extraop then
							extraop(mat:Clone(),e,tp,eg,ep,ev,re,r,rp,tc)
						else
							Duel.ReleaseRitualMaterial(mat)
						end
						Duel.BreakEffect()
						Duel.SpecialSummon(tc,SUMMON_TYPE_RITUAL,tp,tp,false,true,sumpos)
						tc:CompleteProcedure()
						if tc:IsFacedown() then Duel.ConfirmCards(1-tp,tc) end
						if stage2 then
							stage2(mat,e,tp,eg,ep,ev,re,r,rp,tc)
						end
					else
						customoperation(mat:Clone(),e,tp,eg,ep,ev,re,r,rp,tc)
					end
					Ritual.SummoningLevel=nil
				end
			end
end,"filter","lvtype","lv","extrafil","extraop","matfilter","stage2","location","forcedselection","customoperation","specificmatfilter","requirementfunc","sumpos","self")

--Ritual Summon, geq fixed lv
Ritual.AddProcGreater = aux.FunctionWithNamedArgs(
function(c,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
	return Ritual.AddProc(c,RITPROC_GREATER,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
end,"handler","filter","lv","desc","extrafil","extraop","matfilter","stage2","location","forcedselection","customoperation","specificmatfilter","requirementfunc","sumpos","extratg","self")

function Ritual.AddProcCode(c,_type,lv,desc,...)
	if not c:IsStatus(STATUS_COPYING_EFFECT) and c.fit_monster==nil then
		local mt=c:GetMetatable()
		mt.fit_monster={...}
	end
	return Ritual.AddProc(c,_type,Auxiliary.FilterBoolFunction(Card.IsCode,...),lv,desc)
end

function Ritual.AddProcGreaterCode(c,lv,desc,...)
	return Ritual.AddProcCode(c,RITPROC_GREATER,lv,desc,...)
end

--Ritual Summon, equal to
Ritual.AddProcEqual = aux.FunctionWithNamedArgs(
function(c,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
	return Ritual.AddProc(c,RITPROC_EQUAL,filter,lv,desc,extrafil,extraop,matfilter,stage2,location,forcedselection,customoperation,specificmatfilter,requirementfunc,sumpos,extratg,self)
end,"handler","filter","lv","desc","extrafil","extraop","matfilter","stage2","location","forcedselection","customoperation","specificmatfilter","requirementfunc","sumpos","extratg","self")

function Ritual.AddProcEqualCode(c,lv,desc,...)
	return Ritual.AddProcCode(c,RITPROC_EQUAL,lv,desc,...)
end
`,Qe=`TributeSub={}
EFFECT_IS_LEGEND=160212041
-- List of Legend cards, to be used with Card.IsLegend
local LEGEND_LIST={160001000,160205001,160418001,160002000,160421015,160404001,160421016,160432004,160003000,
160006000,160417001,160429001,160318004,160417002,160310002,160417003,160011000,160012000,160008000,160005000,
160009000,160007000,160004000,160010000,160318001,160432002,160310001,160318002,160318003,160201009,160202048,
160203018,160203023,160204048,160204049,160205069,160205070,160206025,160310003,160318006,160408003,160411003,
160417004,160417006,160421017,160428099,160428100,160432003,160202019,160318005,160417005,160418003,160434005,
160436005,160437001,160206019,160206002,160206008,160206022,160206028,160013020,160440001,160440002,160440003,
160429002,160208063,160208064,160208065,160014065,160446002,160015056,160210001,160207060,160210032,160210029,
160210058,160440010,160016033,160016034,160440011,160211080,160402039,160017033,160402040,160429003,160320014,
160320038,160018036,160212004,160212003,160402044,160212075,160212001,160402045,160019063,160019064,160019065,
160213078,160213082,160402047,160213084,160020059,160213076,160020001,160020040,160020000,160214052,160323029,
160214020,160021065,160021027,160402052,160215086,160324001,160402055,160324022,160023000,160217058,160024000,
160024029,160402062,160402064,160219001,160402065,160459002,160459004,160459003,160459025,160219053,160219101,
160220049,160459026,160459027,160459028,160459032,160459033,160459035,160028021}
-- Returns if a card is a Legend. Can be updated if a GetOT function is added to the core
function Card.IsLegend(c)
	return c:IsHasEffect(EFFECT_IS_LEGEND) or c:IsOriginalCode(table.unpack(LEGEND_LIST))
end

if Duel.IsDuelType(DUEL_INVERTED_QUICK_PRIORITY) then
	--Traps cannot be chained to each other
	local traprush1=Effect.GlobalEffect()
	traprush1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	traprush1:SetCode(EVENT_CHAINING)
	traprush1:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
							local rc=re:GetHandler()
							if re:IsHasType(EFFECT_TYPE_ACTIVATE) and re:IsTrapEffect() then
								Duel.SetChainLimit(aux.FALSE)
							end
						end)
	Duel.RegisterEffect(traprush1,0)
	--Traps cannot miss timing and can be activated in the Damage Step
	Card.RegisterEffect=(function()
		local oldfunc=Card.RegisterEffect
		return function(card,eff,...)
			if card:IsTrap() and eff:IsHasType(EFFECT_TYPE_ACTIVATE) then
				local prop1,prop2=eff:GetProperty()
				eff:SetProperty(prop1|EFFECT_FLAG_DELAY|EFFECT_FLAG_DAMAGE_STEP,prop2)
			end
			--Detect if "eff" is a Continuous Effect
            local eff_type=eff:GetType()
            if not eff:IsActivated() and eff:GetRange()&LOCATION_MZONE>0 and eff:GetReset()==0
                and not eff:IsHasProperty(EFFECT_FLAG_CANNOT_DISABLE) then
                --Mark "card" as a card with a Continuous Effect
                card:RegisterFlagEffect(FLAG_HAS_CONTINUOUS_EFFECT,0,0,0)
                --Change the effect's condition to return false if it has the "negation" flag
                local prev_cond=eff:GetCondition()
                eff:SetCondition(function(e,...)
                                    return (prev_cond==nil or prev_cond(e,...)) and not e:GetHandler():HasFlagEffect(FLAG_NEGATE_CONTINUOUS_EFFECT)
                                end)
            end
            return oldfunc(card,eff,...)
		end
	end)()
end
function Card.IsCanChangePositionRush(c)
	return c:IsCanChangePosition() and not c:IsMaximumMode()
end
function Card.CanChangeIntoTypeRush(c,type,turnvalue)
	if not c:IsRace(type) then return true end
	if c:IsOriginalRace(type) then return false end
	if not c:IsHasEffect(EFFECT_CHANGE_RACE) then return true end
	if nil==turnvalue then turnvalue=1 end
	local eff={c:GetCardEffect(EFFECT_CHANGE_RACE)}
	for _,te in ipairs(eff) do
		local effType=te:GetType()
		if effType~=EFFECT_TYPE_FIELD and eff_type~=EFFECT_TYPE_EQUIP then
			local _,effectvalue=te:GetReset()
			if effectvalue>=turnvalue then return false end
		end
	end
	return true
end
function Card.CanChangeIntoAttributeRush(c,attribute,turnvalue)
	if not c:IsAttribute(attribute) then return true end
	if c:IsOriginalAttribute(attribute) then return false end
	if not c:IsHasEffect(EFFECT_CHANGE_ATTRIBUTE) then return true end
	if nil==turnvalue then turnvalue=1 end
	local eff={c:GetCardEffect(EFFECT_CHANGE_ATTRIBUTE)}
	for _,te in ipairs(eff) do
		local effType=te:GetType()
		if effType~=EFFECT_TYPE_FIELD and eff_type~=EFFECT_TYPE_EQUIP then
			local _,effectvalue=te:GetReset()
			if effectvalue>=turnvalue then return false end
		end
	end
	return true
end

--Add function to simplify some effect
--c: the card gaining effect
--reset: when the effect should disappear
--rc: the card giving effect
--condition: condition for the effect to be "active"
--properties: properties beside EFFECT_FLAG_CLIENT_HINT
function Card.AddPiercing(c,reset,rc,condition,properties)
	local e1=nil
	if rc then
		e1=Effect.CreateEffect(rc)
	else
		e1=Effect.CreateEffect(c)
	end
	e1:SetDescription(3208)
	if not properties then properties=0 end
	e1:SetProperty(EFFECT_FLAG_CLIENT_HINT+properties)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_PIERCE)
	if condition then e1:SetCondition(condition) end
	if reset then e1:SetReset(reset) end
	c:RegisterEffect(e1)
end

--Double/Triple tribute handler
FLAG_HAS_DOUBLE_TRIBUTE=160015004
FLAG_TRIPLE_TRIBUTE=160012000
FLAG_NO_TRIBUTE=160001029
FLAG_DOUBLE_TRIB=160009052 --Executie up
FLAG_DOUBLE_TRIB_DRAGON=160402002 --righteous dragon
FLAG_DOUBLE_TRIB_FIRE=160007025 --dododo second
FLAG_DOUBLE_TRIB_WINGEDBEAST=160005033 --blasting bird
FLAG_DOUBLE_TRIB_LIGHT=160414001 --ultimate flag beast surge bicorn
FLAG_DOUBLE_TRIB_MACHINE=160414101
FLAG_DOUBLE_TRIB_DARK=160317015 --Voidvelgr Globule
FLAG_DOUBLE_TRIB_GALAXY=160317115
FLAG_DOUBLE_TRIB_WIND=160011022 -- Bluegrass Stealer
FLAG_DOUBLE_TRIB_PSYCHIC=160011122
FLAG_DOUBLE_TRIB_LEVEL7=160205051 -- Double Twin Dragon
FLAG_DOUBLE_TRIB_GREYSTORM=160414002 -- Cosmo Predictor
FLAG_DOUBLE_TRIB_200_DEF=160012015 -- Green-Eyes Star Cat
FLAG_DOUBLE_TRIB_NORMAL=160319014 -- Light Effigy
FLAG_DOUBLE_TRIB_LEVEL8=160015035 -- Darkness Doom Giant
FLAG_DOUBLE_TRIB_WYRM=160015011 -- Demolition Soldier Ashiba Bikke
FLAG_DOUBLE_TRIB_FIEND=160210078 -- Royal Rebel's Guardian
FLAG_DOUBLE_TRIB_SPELLCASTER=160017008 -- Releaslayer
FLAG_DOUBLE_TRIB_0_ATK=160017041 -- Multiply Skull
FLAG_DOUBLE_TRIB_0_DEF=160017141
FLAG_DOUBLE_TRIB_EFFECT=160017241
FLAG_DOUBLE_TRIB_LEGEND=160212047 -- Legend Scout
FLAG_DOUBLE_TRIB_FAIRY=160019009 -- Dice Key Lilith
FLAG_DOUBLE_TRIB_OBLIVION=160020004 -- Chaos Coolstars
FLAG_DOUBLE_TRIB_REQUIEM=160020104
FLAG_DOUBLE_TRIB_EARTH=160021008 --Mamabot
FLAG_DOUBLE_TRIB_OTS_OBLIVION=160022005 --OuTerverSe Needle Maker
FLAG_DOUBLE_TRIB_ZOMBIE=160023012 --Necromaid Guard
FLAG_DOUBLE_TRIB_INSECT=160024025 --Delirium Teega
function Card.AddDoubleTribute(c,id,otfilter,eftg,reset,...)
	for i,flag in ipairs{...} do
		c:RegisterFlagEffect(flag,reset,0,1)
	end
	c:RegisterFlagEffect(FLAG_HAS_DOUBLE_TRIBUTE,reset,0,1)
	local e1=aux.summonproc(c,true,true,1,1,SUMMON_TYPE_TRIBUTE+100,aux.Stringid(id,0),otfilter)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
	e2:SetRange(LOCATION_MZONE)
	e2:SetTargetRange(LOCATION_HAND,LOCATION_HAND)
	e2:SetTarget(eftg)
	e2:SetLabelObject(e1)
	if reset~=0 then e2:SetReset(reset) end
	c:RegisterEffect(e2)
	local e3=aux.summonproc3trib(c,aux.Stringid(id,1),otfilter)
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_GRANT)
	e4:SetRange(LOCATION_MZONE)
	e4:SetTargetRange(LOCATION_HAND,LOCATION_HAND)
	e4:SetTarget(aux.ThreeTribGrantTarget(eftg))
	e4:SetLabelObject(e3)
	if reset~=0 then e4:SetReset(reset) end
	c:RegisterEffect(e4)
end
function aux.DoubleTributeCon(e,tp,eg,ep,ev,re,r,rp)
	return not Duel.IsPlayerAffectedByEffect(tp,FLAG_NO_TRIBUTE)
end
--function to check if the monster have the flag for double tribute (used in otfilter)
function Card.CanBeDoubleTribute(c,...)
	if c:GetFlagEffect(FLAG_DOUBLE_TRIB)~=0 then return false end
	local totalFlags=0
	for i,flag in ipairs{...} do
		totalFlags=totalFlags+flag
		if c:GetFlagEffect(flag)~=0 then return false end
	end
	if c:GetFlagEffect(totalFlags)~=0 then return false end
	return true
end
--function to check if the monster can get the corresponding double tribute flags
--explanation: you can use Executie up on a monster like Rightous dragon that used its own effect to become a double tribute for dragon, it then become usable as 2 tribute for any monsters not just dragon
--but the opposite scenario don't work, if you used executie up on a Righteous dragon making it a double tribute for any monster, you can't activate righteous dragon effect
function Card.IsDoubleTribute(c,...)
	--check for each individual flag
	for i,flag in ipairs{...} do
		if c:GetFlagEffect(flag)==0 then return false end
	end
	return true
end
function Card.AddNoTributeCheck(c,id,stringid,rangeP1,rangeP2)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(FLAG_NO_TRIBUTE)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
	e1:SetRange(LOCATION_MZONE)
	e1:SetDescription(aux.Stringid(id,stringid))
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetReset(RESET_PHASE+PHASE_END+RESET_OPPO_TURN,1)
	e1:SetTargetRange(rangeP1,rangeP2)
	c:RegisterEffect(e1)
end
function Duel.AddNoTributeCheck(c,tp,id,stringid,rangeP1,rangeP2)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(FLAG_NO_TRIBUTE)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
	e1:SetDescription(aux.Stringid(id,stringid))
	e1:SetTargetRange(rangeP1,rangeP2)
	e1:SetReset(RESET_PHASE+PHASE_END+RESET_OPPO_TURN,1)
	Duel.RegisterEffect(e1,tp)
end
function aux.summonproc(c,ns,opt,min,max,val,desc,f,sumop)
	val = val or SUMMON_TYPE_TRIBUTE
	local e1=Effect.CreateEffect(c)
	if desc then e1:SetDescription(desc) end
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetType(EFFECT_TYPE_SINGLE)
	if ns and opt then
		e1:SetCode(EFFECT_SUMMON_PROC)
	else
		e1:SetCode(EFFECT_LIMIT_SUMMON_PROC)
	end
	if ns then
		e1:SetCondition(Auxiliary.NormalSummonCondition1(min,max,f))
		e1:SetTarget(Auxiliary.NormalSummonTarget(min,max,f))
		e1:SetOperation(Auxiliary.NormalSummonOperation(min,max,sumop))
	else
		e1:SetCondition(Auxiliary.NormalSummonCondition2())
	end
	e1:SetValue(val)
	return e1
end
function aux.ThreeTribGrantTarget(eftg)
	return function(e,c)
		return eftg(e,c) and c:GetFlagEffect(FLAG_TRIPLE_TRIBUTE)~=0
	end
end
function aux.summonproc3trib(c,desc,otfilter)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	if desc then e1:SetDescription(desc) end
	e1:SetCode(EFFECT_SUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCondition(aux.ThreeTributeCondition(otfilter))
	e1:SetTarget(aux.ThreeTributeTarget(otfilter))
	e1:SetOperation(aux.ThreeTributeOperation())
	e1:SetValue(SUMMON_TYPE_TRIBUTE+1)
	c:RegisterEffect(e1)
	return e1
end
function aux.ThreeTributeCondition(otfilter)
	return function (e,c)
		if c==nil then return true end
		if not c:IsLevelAbove(7) then return false end
		local tp=e:GetHandlerPlayer()
		local rg1=Duel.GetTributeGroup(c)
		local rg2=Duel.GetMatchingGroup(otfilter,tp,LOCATION_MZONE,LOCATION_MZONE,nil,tp)
		return aux.SelectUnselectGroup(rg1,e,tp,2,2,aux.ChkfMMZ(1),0)
			and aux.SelectUnselectGroup(rg2,e,tp,1,1,aux.ChkfMMZ(1),0)
	end
end
function aux.ThreeTributeTarget(otfilter)
	return function (e,tp,eg,ep,ev,re,r,rp,c)
		local rg1=Duel.GetMatchingGroup(otfilter,tp,LOCATION_MZONE,LOCATION_MZONE,nil,tp)
		local mg1=aux.SelectUnselectGroup(rg1,e,tp,1,1,aux.ChkfMMZ(1),1,tp,HINTMSG_RELEASE,nil,nil,true)
		if #mg1>0 then
			local sg=mg1:GetFirst()
			local rg2=Duel.GetTributeGroup(e:GetHandler())
			rg2:RemoveCard(sg)
			local mg2=aux.SelectUnselectGroup(rg2,e,tp,1,1,nil,1,tp,HINTMSG_RELEASE,nil,nil,true)
			mg1:Merge(mg2)
		end
		if #mg1==2 then
			mg1:KeepAlive()
			e:SetLabelObject(mg1)
			return true
		end
		return false
	end
end
function aux.ThreeTributeOperation()
	return function (e,tp,eg,ep,ev,re,r,rp,c)
		local g=e:GetLabelObject()
		if not g then return end
		c:SetMaterial(g)
		Duel.Release(g,REASON_COST)
		g:DeleteGroup()
	end
end

--Utility functions for Rush
--Returns true if a monster can get a piercing effect as per Rush rules
function Card.CanGetPiercingRush(c)
	if c:IsHasEffect(EFFECT_CANNOT_ATTACK) or not Duel.IsAbleToEnterBP() then return false end
	local e=c:IsHasEffect(EFFECT_PIERCE)
	if e==nil then return true end
    return e:GetReset()==0
end
-- Checks if the monster would be a valid target for the equip card
-- Needed because Rush cards typically don't need this check after they are equipped
function Card.CheckEquipTargetRush(equip,monster)
	local effect=equip:GetActivateEffect()
	if nil~=effect then
		local filter=effect:GetTarget()
		if nil~=filter then
			return filter(effect,effect:GetHandlerPlayer(),nil,nil,nil,nil,nil,nil,nil,monster)
		end
	end
	return false
end
function Card.GetMaterialCountRush(c)
	if c:GetSummonType()==SUMMON_TYPE_TRIBUTE+100 then return c:GetMaterialCount()+1 end
	return c:GetMaterialCount()
end

FLAG_HAS_CONTINUOUS_EFFECT=160015036
FLAG_NEGATE_CONTINUOUS_EFFECT=160015136
function Card.HasContinuousRushEffect(card)
    if card:HasFlagEffect(FLAG_HAS_CONTINUOUS_EFFECT) then return true end
    --If it doesn't have the flag mark then check if it's in Maximum Mode and any of the other pieces has the flag
    if card:IsMaximumMode() then
        local maximum_pieces=Duel.GetMatchingGroup(Card.IsMaximumMode,card:GetControler(),LOCATION_MZONE,0,nil)
        return maximum_pieces:IsExists(Card.HasFlagEffect,1,nil,FLAG_HAS_CONTINUOUS_EFFECT)
    end
    return false
end
function Card.NegateContinuousRushEffects(card,resets)
    if card:IsMaximumMode() then
        local maximum_pieces=Duel.GetMatchingGroup(Card.IsMaximumMode,card:GetControler(),LOCATION_MZONE,0,nil)
        for tc in maximum_pieces:Iter() do
            tc:RegisterFlagEffect(FLAG_NEGATE_CONTINUOUS_EFFECT,resets,0,1)
        end
    else
        card:RegisterFlagEffect(FLAG_NEGATE_CONTINUOUS_EFFECT,resets,0,1)
    end
end
function Duel.ChangeToFaceupAttackOrFacedownDefense(card,tp)
	if not card:IsCanChangePosition() then return end
	if card:IsAttackPos() then
		return Duel.ChangePosition(card,POS_FACEDOWN_DEFENSE)
	elseif card:IsFacedown() then
		return Duel.ChangePosition(card,POS_FACEUP_ATTACK)
	else
		local op=Duel.SelectOption(tp,aux.Stringid(160018023,2),aux.Stringid(160018023,3))
		if op==0 then
			return Duel.ChangePosition(card,0,0,POS_FACEUP_ATTACK,POS_FACEUP_ATTACK)
		else
			return Duel.ChangePosition(card,POS_FACEDOWN_DEFENSE)
		end
	end
end

TRIBUTE_SUB_FLAG=160020055
--Tribute Substitute ("if you would Tribute Summon a X monster in Attack Position, you can Tribute the chosen opponent's monster instead of 1 monster on your field.")
function Card.AddTributeSubstitute(tc,filter,resets,rc)
	local e1=nil
	local e2=nil
	local e3=nil
	local stringid=TRIBUTE_SUB_FLAG
	if rc then stringid=rc:GetCode() end
	local tp=tc:GetControler()
	if rc then tp=rc:GetControler() end
	--Target flag
	if rc then
		e1=Effect.CreateEffect(rc)
	else
		e1=Effect.CreateEffect(tc)
	end
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetCode(TRIBUTE_SUB_FLAG)
	e1:SetValue(2)
	e1:SetReset(RESET_EVENT|RESETS_STANDARD|resets)
	tc:RegisterEffect(e1)
	--Summon proc for Level 5-6 monsters
	if rc then
		e2=Effect.CreateEffect(rc)
	else
		e2=Effect.CreateEffect(tc)
	end
	e2:SetDescription(aux.Stringid(stringid,1))
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_SUMMON_PROC)
	e2:SetTargetRange(LOCATION_HAND,0)
	e2:SetCondition(TributeSub.otcon1)
	e2:SetTarget(aux.FieldSummonProcTg(TributeSub.ottg1(filter),TributeSub.sumtg1))
	e2:SetOperation(TributeSub.otop)
	e2:SetValue(SUMMON_TYPE_TRIBUTE)
	e2:SetReset(resets)
	Duel.RegisterEffect(e2,tp)
	--Summon proc for Level 7+ monsters
	if rc then
		e3=Effect.CreateEffect(rc)
	else
		e3=Effect.CreateEffect(tc)
	end
	e3:SetDescription(aux.Stringid(stringid,1))
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_SUMMON_PROC)
	e3:SetTargetRange(LOCATION_HAND,0)
	e3:SetCondition(TributeSub.otcon2)
	e3:SetTarget(aux.FieldSummonProcTg(TributeSub.ottg2(filter),TributeSub.sumtg2))
	e3:SetOperation(TributeSub.otop)
	e3:SetValue(SUMMON_TYPE_TRIBUTE)
	e3:SetReset(resets)
	Duel.RegisterEffect(e3,tp)
end
function TributeSub.tgfilter1(c,e)
	return c:IsReleasable(REASON_SUMMON) and c:IsNotMaximumModeSide()
end
function TributeSub.tgfilter2(c,e)
	return c:IsReleasable(REASON_SUMMON) and c:IsNotMaximumModeSide() and c:IsHasEffect(TRIBUTE_SUB_FLAG) and not c:IsHasEffect(EFFECT_UNRELEASABLE_SUM)
end
function TributeSub.tgfilter(c,e,tp)
	if c:IsControler(tp) then return TributeSub.tgfilter1(c,e) end
	return TributeSub.tgfilter2(c,e)
end
function TributeSub.otcon1(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(TributeSub.tgfilter2,tp,0,LOCATION_MZONE,1,nil,e)
end
function TributeSub.ottg1(filter)
	return function(e,c)
		return filter(c) and c:IsLevel(5,6)
	end
end
function TributeSub.sumtg1(e,tp,eg,ep,ev,re,r,rp,c)
	local oppg=Duel.GetMatchingGroup(TributeSub.tgfilter2,tp,0,LOCATION_MZONE,nil,e)
	local g1=oppg:Select(tp,1,1,true,nil)
	if not g1 then return false end
	g1:KeepAlive()
	e:SetLabelObject(g1)
	return true
end
function TributeSub.otop(e,tp,eg,ep,ev,re,r,rp,c)
	local sg=e:GetLabelObject()
	if not sg then return end
	c:SetMaterial(sg)
	Duel.Release(sg,REASON_SUMMON)
	sg:DeleteGroup()
end
function TributeSub.otcon2(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>-1
		and Duel.IsExistingMatchingCard(TributeSub.tgfilter,tp,LOCATION_MZONE,LOCATION_MZONE,2,nil,e,tp)
end
function TributeSub.ottg2(filter)
	return function(e,c)
		return filter(c) and c:IsLevelAbove(7)
	end
end
function TributeSub.sumtg2(e,tp,eg,ep,ev,re,r,rp,c)
	local sg=Duel.GetMatchingGroup(TributeSub.tgfilter,tp,LOCATION_MZONE,LOCATION_MZONE,nil,e,tp)
	local g1=aux.SelectUnselectGroup(sg,1,tp,2,2,aux.ChkfMMZ(1),1,tp,HINTMSG_RELEASE,nil,nil,true)
	if #g1<2 then return false end
	g1:KeepAlive()
	e:SetLabelObject(g1)
	return true
end`,je=`HINT_SKILL = 200
HINT_SKILL_COVER = 201
HINT_SKILL_FLIP  = 202
HINT_SKILL_REMOVE = 203

SKILL_COVER =   300000000
VRAINS_SKILL_COVER  =   300000001

EFFECT_NEGATE_SKILL =   152000015
--c: the card you want the cover (card)
--coverNum: the number of the cover, for ex, for the second cover, you pass 2 as a parameter (int)
function Auxiliary.GetCover(c,coverNum)
 return SKILL_COVER+(coverNum*1000000)+(c:GetOriginalRace())
end

--function that return if the player (tp) can activate the skill
--condition is no chain, it is your turn and it is the Main Phase
function Auxiliary.CanActivateSkill(tp)
	return Duel.GetCurrentChain()==0 and Duel.IsTurnPlayer(tp) and Duel.IsMainPhase()
end
--If the card have an "You draw 1 less card at the beginning of the Duel" condition
Auxiliary.Drawless={}
function Auxiliary.AddDrawless(c,drawless)
	local typ=type(drawless)
	if typ=="number" or (typ=="boolean" and drawless) then
		Auxiliary.Drawless[c]=typ=="number" and drawless or 1
	end
end
function Auxiliary.drawlessop(e)
	e:Reset()
	local t={}
	t[0]=0
	t[1]=0
	for c,val in pairs(aux.Drawless) do
		t[c:GetControler()]=t[c:GetControler()]+val
	end
	for p=0,1 do
		if t[p]~=0 then
			Debug.SetPlayerInfo(p,Duel.GetLP(p),Duel.GetStartingHand(p)-t[p],Duel.GetDrawCount(p))
		end
	end
end
local drawlesseff=Effect.GlobalEffect()
drawlesseff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
drawlesseff:SetCode(EVENT_STARTUP)
drawlesseff:SetOperation(aux.drawlessop)
Duel.RegisterEffect(drawlesseff,0)

-- proc for Field skills
-- c: the skill (card)
-- coverNum: the cover corresponding to the back (int)
-- drawless: if the player draw 1 less card at the start of the duel (bool) or the amount of cards to draw less (int)
function Auxiliary.AddFieldSkillProcedure(c,coverNum,drawless)
	c:Cover(Auxiliary.GetCover(c,coverNum))
	--place in field zone
	local e1=Effect.CreateEffect(c)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_STARTUP)
	e1:SetCountLimit(1)
	e1:SetRange(0x5f)
	e1:SetLabel(0)
	e1:SetOperation(Auxiliary.fieldop)
	c:RegisterEffect(e1)
	--cannot to deck
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e2:SetRange(0xff)
	e2:SetCode(EFFECT_CANNOT_TO_DECK)
	e2:SetValue(1)
	c:RegisterEffect(e2)
	Auxiliary.AddDrawless(c,drawless)
end
function Auxiliary.fieldop(e,tp,eg,ep,ev,re,r,rp)
	Duel.DisableShuffleCheck(true)
	local p=e:GetHandler():GetControler()
	Duel.MoveToField(e:GetHandler(),tp,tp,LOCATION_FZONE,POS_FACEDOWN,true)
	Duel.ChangePosition(e:GetHandler(),POS_FACEUP)
	if e:GetHandler():IsPreviousLocation(LOCATION_HAND) then
		Duel.Draw(p,1,REASON_RULE)
	end
	e:Reset()
end

-- proc for continuous Spell/Trap Skill
-- c: the card (card)
-- coverNum: the Number of the cover (int)
-- drawless: if the player draw 1 less card at the start of the duel (bool) or the amount of cards to draw less (int)
-- flip: if the continuous card get flipped at the start of the duel (bool)
function Auxiliary.AddContinuousSkillProcedure(c,coverNum,drawless,flip)
	c:Cover(Auxiliary.GetCover(c,coverNum))
	--place in correct zone, then if required, flip the skill
	local e1=Effect.CreateEffect(c)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_STARTUP)
	e1:SetCountLimit(1)
	e1:SetRange(0x5f)
	e1:SetLabel(0)
	e1:SetOperation(Auxiliary.continuousOp(flip))
	c:RegisterEffect(e1)
	--cannot to deck
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_SINGLE)
	e2:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e2:SetRange(0xff)
	e2:SetCode(EFFECT_CANNOT_TO_DECK)
	e2:SetValue(1)
	c:RegisterEffect(e2)
	Auxiliary.AddDrawless(c,drawless)
end
function Auxiliary.continuousOp(flip)
	return function(e,tp,eg,ep,ev,re,r,rp)
		Duel.DisableShuffleCheck(true)
		local p=e:GetHandlerPlayer()
		Duel.MoveToField(e:GetHandler(),tp,tp,LOCATION_SZONE,POS_FACEDOWN,true,(1 << 2))
		if flip then
			Duel.ChangePosition(e:GetHandler(),POS_FACEUP)
		end
		if e:GetHandler():IsPreviousLocation(LOCATION_HAND) then
			Duel.Draw(p,1,REASON_RULE)
		end
		e:Reset()
	end
end

-- Proc for basic skill
-- c: the card (card)
-- coverNum: the Number of the cover (int)
-- drawless: if the player draw 1 less card at the start of the duel (bool) or the amount of cards to draw less (int)
-- flip con: condition to activate the skill (function)
-- flipOp: operation related to the skill activation (function)
function Auxiliary.AddSkillProcedure(c,coverNum,drawless,skillcon,skillop,countlimit)
	--activate
	local e1=Effect.CreateEffect(c)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_STARTUP)
	e1:SetRange(0x5f)
	e1:SetOperation(Auxiliary.SetSkillOp(coverNum,skillcon,skillop,countlimit,EVENT_FREE_CHAIN))
	c:RegisterEffect(e1)
	Auxiliary.AddDrawless(c,drawless)
end

-- Duel.Hint(HINT_SKILL_COVER,1,coverID|(BackEntryID<<32))
-- Duel.Hint(HINT_SKILL,1,FrontID)
function Auxiliary.SetSkillOp(coverNum,skillcon,skillop,countlimit,efftype)
	return function(e,tp,eg,ep,ev,re,r,rp)
		local c=e:GetHandler()
		if skillop~=nil then
			local e1=Effect.CreateEffect(c)
			e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
			e1:SetCode(efftype)
			if type(countlimit)=="number" then
				e1:SetCountLimit(countlimit)
			end
			e1:SetCondition(skillcon)
			e1:SetOperation(skillop)
			Duel.RegisterEffect(e1,e:GetHandlerPlayer())
		end
		local coverid = Auxiliary.GetCover(c,coverNum)
		Duel.DisableShuffleCheck(true)
		Duel.SendtoDeck(c,tp,-2,REASON_RULE)
		--generate the skill in the "skill zone"
		Duel.Hint(HINT_SKILL_COVER,c:GetControler(),coverid|(coverid<<32))
		Duel.Hint(HINT_SKILL,c:GetControler(),c:GetCode())
		--send to limbo then draw 1 if the skill was in the hand
		if c:IsPreviousLocation(LOCATION_HAND) then
			Duel.Draw(c:GetControler(),1,REASON_RULE)
		end
		e:Reset()
	end
end

-- Function for the skills that "trigger" at the start of the turn/Before the Draw
-- c: the card (card)
-- coverNum: the Number of the cover (int)
-- drawless: if the player draw 1 less card at the start of the duel (bool) or the amount of cards to draw less (int)
-- flip con: condition to activate the skill (function)
-- flipOp: operation related to the skill activation (function)
function Auxiliary.AddPreDrawSkillProcedure(c,coverNum,drawless,skillcon,skillop,countlimit)
	local e1=Effect.CreateEffect(c)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_STARTUP)
	e1:SetRange(0x5f)
	e1:SetOperation(Auxiliary.SetSkillOp(coverNum,skillcon,skillop,countlimit,EVENT_PREDRAW))
	c:RegisterEffect(e1)
	Auxiliary.AddDrawless(c,drawless)
end

--Proc for Vrains Skills
--flip con: condition to activate the skill (function)
--flipOp: operation related to the skill activation (function)
--efftype: Event to trigger the Skill, default to EVENT_FREE_CHAIN. Additionally accept EFFECT_NEGATE_SKILL for Anti Skill (int)
function Auxiliary.AddVrainsSkillProcedure(c,skillcon,skillop,efftype)
	efftype=efftype or EVENT_FREE_CHAIN
	--activate
	local e1=Effect.CreateEffect(c)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_STARTUP)
	e1:SetRange(0x5f)
	e1:SetOperation(Auxiliary.SetVrainsSkillOp(skillcon,skillop,efftype))
	c:RegisterEffect(e1)
end
function Auxiliary.SetVrainsSkillOp(skillcon,skillop,efftype)
	return function(e,tp,eg,ep,ev,re,r,rp)
		local c=e:GetHandler()
		if skillop~=nil then
			local e1=Effect.CreateEffect(c)
			if efftype~=EFFECT_NEGATE_SKILL then
				e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
			else
				e1:SetType(EFFECT_TYPE_FIELD)
				e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
				e1:SetTargetRange(1,0)
			end
			e1:SetCode(efftype)
			e1:SetCondition(skillcon)
			e1:SetOperation(skillop)
			Duel.RegisterEffect(e1,e:GetHandlerPlayer())
			if efftype==EVENT_FREE_CHAIN then
				local e1=Effect.CreateEffect(c)
				e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
				e1:SetCode(EVENT_CHAIN_END)
				e1:SetCondition(skillcon)
				e1:SetOperation(function(e,tp,eg,ep,ev,re,r,rp) if Duel.SelectYesNo(tp,aux.Stringid(c:GetOriginalCode(),0)) then skillop(e,tp,eg,ep,ev,re,r,rp) end end)
				Duel.RegisterEffect(e1,e:GetHandlerPlayer())
			end
		end
		Duel.DisableShuffleCheck(true)
		Duel.SendtoDeck(c,tp,-2,REASON_RULE)
		Duel.Hint(HINT_SKILL_COVER,c:GetControler(),VRAINS_SKILL_COVER)
		Duel.Hint(HINT_SKILL,c:GetControler(),c:GetCode())
		if c:IsPreviousLocation(LOCATION_HAND) then
			Duel.Draw(c:GetControler(),1,REASON_RULE)
		end
		e:Reset()
	end
end

--Function to check whether the Skill would be negated by Anti Skill
function Auxiliary.CheckSkillNegation(e,tp)
	if Duel.IsPlayerAffectedByEffect(1-tp,EFFECT_NEGATE_SKILL) then
		local eff=Duel.GetPlayerEffect(1-tp,EFFECT_NEGATE_SKILL)
		if eff:GetCondition()(eff,1-tp,e) then
			local chk=eff:GetOperation()(eff,1-tp,e)
			if chk then Duel.Hint(HINT_MESSAGE,tp,aux.Stringid(EFFECT_NEGATE_SKILL,1)) end
			return chk
		else return false end
	else return false end
end
`,$e=`Spirit={}

FLAG_SPIRIT_RETURN=2

function Spirit.AddProcedure(c,...)
	--Return this card to the hand during the End Phase
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(1105)
	e1:SetCategory(CATEGORY_TOHAND)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_F)
	e1:SetCode(EVENT_PHASE+PHASE_END)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCondition(Spirit.MandatoryReturnCondition)
	e1:SetTarget(Spirit.MandatoryReturnTarget)
	e1:SetOperation(Spirit.ReturnOperation)
	c:RegisterEffect(e1)
	--Optional return in case of "SPIRIT_MAYNOT_RETURN" effects
	local e2=e1:Clone()
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_O)
	e2:SetCondition(Spirit.OptionalReturnCondition)
	e2:SetTarget(Spirit.OptionalReturnTarget)
	c:RegisterEffect(e2)
	--Effects that register the flags
	local feffs={}
	for _,event in ipairs{...} do
		local fe1=Effect.CreateEffect(c)
		fe1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
		fe1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
		fe1:SetCode(event)
		fe1:SetOperation(function(e) e:GetHandler():RegisterFlagEffect(FLAG_SPIRIT_RETURN,RESETS_STANDARD_PHASE_END,0,1) end)
		c:RegisterEffect(fe1)
		table.insert(feffs,fe1)
	end
	return e1,e2,table.unpack(feffs)
end

function Spirit.CommonCondition(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:HasFlagEffect(FLAG_SPIRIT_RETURN) and not c:IsHasEffect(EFFECT_SPIRIT_DONOT_RETURN)
end

function Spirit.MandatoryReturnCondition(e,tp,eg,ep,ev,re,r,rp)
	return Spirit.CommonCondition(e) and not e:GetHandler():IsHasEffect(EFFECT_SPIRIT_MAYNOT_RETURN)
end

function Spirit.MandatoryReturnTarget(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	local c=e:GetHandler()
	c:ResetFlagEffect(FLAG_SPIRIT_RETURN)
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,c,1,0,0)
end

function Spirit.OptionalReturnCondition(e,tp,eg,ep,ev,re,r,rp)
	return Spirit.CommonCondition(e) and e:GetHandler():IsHasEffect(EFFECT_SPIRIT_MAYNOT_RETURN)
end

function Spirit.OptionalReturnTarget(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToHand() end
	c:ResetFlagEffect(FLAG_SPIRIT_RETURN)
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,c,1,0,0)
end

function Spirit.ReturnOperation(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if c:IsRelateToEffect(e) then
		Duel.SendtoHand(c,nil,REASON_EFFECT)
	end
end`,Je=`if not aux.SynchroProcedure then
	aux.SynchroProcedure = {}
	Synchro = aux.SynchroProcedure
end
if not Synchro then
	Synchro = aux.SynchroProcedure
end
function Synchro.NonTuner(f,a,b,c)
	return	function(target,scard,sumtype,tp)
				return target:IsNotTuner(scard,tp) and (not f or f(target,a,b,c))
			end
end
function Synchro.NonTunerEx(f,val)
	return	function(target,scard,sumtype,tp)
				return target:IsNotTuner(scard,tp) and f(target,val,scard,sumtype,tp)
			end
end
function Synchro.NonTunerEx2(f,...)
	local params={...}
	return	function(target,scard,sumtype,tp)
				return target:IsNotTuner(scard,tp) and f(target,scard,sumtype,tp,table.unpack(params))
			end
end
function Synchro.NonTunerCode(...)
	local params={...}
	return	function(target,scard,sumtype,tp)
				return target:IsNotTuner(scard,tp) and target:IsSummonCode(scard,sumtype,tp,table.unpack(params))
			end
end
Synchro.CheckAdditional=nil
--Synchro monster, m-n tuners + m-n monsters
function Synchro.AddProcedure(c,...)
	--parameters (f1,min1,max1,f2,min2,max2,sub1,sub2,req1,req2,reqm)
	if c.synchro_type==nil then
		local code=c:GetOriginalCode()
		local mt=c:GetMetatable()
		mt.synchro_type=1
		mt.synchro_parameters={...}
		if type(mt.synchro_parameters[2])=='function' then
			error("Old Synchro Procedure detected in c"..code..".lua",2)
		end
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetDescription(1172)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetRange(LOCATION_EXTRA)
	e1:SetCondition(Synchro.Condition(...))
	e1:SetTarget(Synchro.Target(...))
	e1:SetOperation(Synchro.Operation)
	e1:SetValue(SUMMON_TYPE_SYNCHRO)
	c:RegisterEffect(e1)
	return e1
end
function Synchro.CheckFilterChk(c,f1,f2,sub1,sub2,sc,tp)
	local te=c:GetCardEffect(EFFECT_SYNCHRO_CHECK)
	if not te then return false end
	local f=te:GetValue()
	local reset=false
	if f(te,c) then
		reset=true
	end
	local res=(c:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) and (not f1 or f1(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))) or not f2 or f2(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) or (sub1 and sub1(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp)) or (sub2 and sub2(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))
	if reset then
		Duel.AssumeReset()
	end
	return res
end
function Synchro.TunerFilter(c,f1,sub1,sc,tp)
	return (c:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) and (not f1 or f1(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))) or (sub1 and sub1(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))
end
function Synchro.NonTunerFilter(c,f2,sub2,sc,tp)
	return not f2 or f2(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) or (sub2 and sub2(c,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))
end
function Synchro.Condition(f1,min1,max1,f2,min2,max2,sub1,sub2,req1,req2,reqm)
	return	function(e,c,smat,mg,min,max)
				if c==nil then return true end
				if c:IsType(TYPE_PENDULUM) and c:IsFaceup() then return false end
				local tp=c:GetControler()
				local dg
				local lv=c:GetLevel()
				local g
				local mgchk
				if mg then
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
					mgchk=true
				else
					local function synchmatfilter(mc)
						local handmatfilter=mc:IsHasEffect(EFFECT_SYNCHRO_MAT_FROM_HAND)
						local handmatvalue=nil
						if handmatfilter then handmatvalue=handmatfilter:GetValue() end
						return (mc:IsLocation(LOCATION_MZONE) and mc:IsFaceup()
							and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)))
							or (handmatfilter and handmatfilter:CheckCountLimit(tp) and handmatvalue(handmatfilter,mc,c))
					end
					dg=Duel.GetMatchingGroup(synchmatfilter,tp,LOCATION_MZONE|LOCATION_HAND,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
					mgchk=false
				end
				g:Remove(function(c,sc)return c:GetSynchroLevel(sc) < 1 end,nil,c)
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if not g:Includes(pg) or pg:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
				if smat then
					if smat:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
					pg:Merge(smat)
					g:Merge(smat)
				end
				local function can_be_tuner_filter(mc)
					local can_be_tuner_eff=mc:IsHasEffect(EFFECT_CAN_BE_TUNER)
					if can_be_tuner_eff==nil then return false end
					local can_be_tuner_eff_value=can_be_tuner_eff:GetValue()
					return (can_be_tuner_eff_value==nil or type(can_be_tuner_eff_value)=="number" or can_be_tuner_eff_value(can_be_tuner_eff,mc,c,g))
						and (not f1 or f1(mc,c,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))
				end
				if sub1 then
					sub1=aux.OR(sub1,can_be_tuner_filter)
				else
					sub1=can_be_tuner_filter
				end
				if g:IsExists(Synchro.CheckFilterChk,1,nil,f1,f2,sub1,sub2,c,tp) then
					--if there is a monster with EFFECT_SYNCHRO_CHECK (Genomix Fighter/Mono Synchron)
					local g2=g:Clone()
					if not mgchk then
						local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
						for thc in g:Iter() do
							local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
							if te then
								local val=te:GetValue()
								local ag=hg:Filter(function(mc) return val(te,mc,c) end,nil) --tuner
								g2:Merge(ag)
							end
						end
					end
					local res=g2:IsExists(Synchro.CheckP31,1,nil,g2,Group.CreateGroup(),Group.CreateGroup(),Group.CreateGroup(),f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
					local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
					aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
					Duel.AssumeReset()
					return res
				else
					--no race change
					local tg
					local ntg
					if mgchk then
						tg=g:Filter(Synchro.TunerFilter,nil,f1,sub1,c,tp)
						ntg=g:Filter(Synchro.NonTunerFilter,nil,f2,sub2,c,tp)
					else
						tg=g:Filter(Synchro.TunerFilter,nil,f1,sub1,c,tp)
						ntg=g:Filter(Synchro.NonTunerFilter,nil,f2,sub2,c,tp)
						local thg=tg:Filter(Card.IsHasEffect,nil,EFFECT_HAND_SYNCHRO)
						thg:Merge(ntg:Filter(Card.IsHasEffect,nil,EFFECT_HAND_SYNCHRO))
						local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
						for thc in aux.Next(thg) do
							local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
							local val=te:GetValue()
							local thag=hg:Filter(function(mc) return Synchro.TunerFilter(mc,f1,sub1,c,tp) and val(te,mc,c) end,nil) --tuner
							local nthag=hg:Filter(function(mc) return Synchro.NonTunerFilter(mc,f2,sub2,c,tp) and val(te,mc,c) end,nil) --non-tuner
							tg:Merge(thag)
							ntg:Merge(nthag)
						end
					end
					local lv=c:GetLevel()
					local res=tg:IsExists(Synchro.CheckP41,1,nil,tg,ntg,Group.CreateGroup(),Group.CreateGroup(),Group.CreateGroup(),min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
					local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
					aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
					return res
				end
				return false
			end
end
function Synchro.CheckP31(c,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	local res
	local rg=Group.CreateGroup()
	for _,te in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
		local val=te:GetValue()
		local tg=g:Filter(function(mc) return val(te,mc) end,nil)
		rg=tg:Filter(function(mc) return not Synchro.TunerFilter(mc,f1,sub1,sc,tp) and not Synchro.NonTunerFilter(mc,f2,sub2,sc,tp) end,nil)
	end
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg1=g:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		rg:Merge(sg1)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	if not mgchk then
		do
			local hanchk=true
			for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				local tgchk=te:GetTarget()
				local trg,ntrg2
				hanchk,trg,ntrg2=tgchk(te,c,sg,g,g,tsg,ntsg)
				if hanchk then
					rg:Merge(trg)
					break
				end
			end
			if not hanchk then return false end
		end
		for tc in sg:Iter() do
			local hanchk=true
			for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				hanchk=te:GetTarget()(te,nil,sg,g,g,tsg,ntsg)
				if hanchk then break end
			end
			if not hanchk then return false end
		end
	end
	g:Sub(rg)
	tsg:AddCard(c)
	sg:AddCard(c)
	local tsg_count=#tsg
	if max and (tsg_count>max or (max-tsg_count)<min2) then
		res = false
	elseif max and (max-tsg_count)==min2 then
		res=tsg:IsExists(Synchro.TunerFilter,tsg_count,nil,f1,sub1,sc,tp) and (not req1 or req1(tsg,sc,tp))
			and g:IsExists(Synchro.CheckP32,1,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif tsg_count<min1 then
		res=g:IsExists(Synchro.CheckP31,1,sg,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif tsg_count<max1 then
		res=g:IsExists(Synchro.CheckP31,1,sg,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
			or (tsg:IsExists(Synchro.TunerFilter,tsg_count,nil,f1,sub1,sc,tp) and (not req1 or req1(tsg,sc,tp))
				and g:IsExists(Synchro.CheckP32,1,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max))
	else
		res=tsg:IsExists(Synchro.TunerFilter,tsg_count,nil,f1,sub1,sc,tp) and (not req1 or req1(tsg,sc,tp))
			and g:IsExists(Synchro.CheckP32,1,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	end
	g:Merge(rg)
	tsg:RemoveCard(c)
	sg:RemoveCard(c)
	if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
		Duel.AssumeReset()
	end
	return res
end
function Synchro.CheckP32(c,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	local res
	local rg=Group.CreateGroup()
	for _,te in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
		local val=te:GetValue()
		local tg=g:Filter(function(mc) return val(te,mc) end,nil)
		rg=tg:Filter(function(mc) return not Synchro.NonTunerFilter(mc,f2,sub2,sc,tp) end,nil)
	end
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg2=g:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		rg:Merge(sg2)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	if not mgchk then
		do
			local hanchk=true
			for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				local tgchk=te:GetTarget()
				local trg2,ntrg2
				hanchk,trg2,ntrg2=tgchk(te,c,sg,Group.CreateGroup(),g,tsg,ntsg)
				if hanchk then
					rg:Merge(ntrg2)
					break
				end
			end
			if not hanchk then return false end
		end
		for tc in sg:Iter() do
			local hanchk=true
			for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				hanchk=te:GetTarget()(te,nil,sg,Group.CreateGroup(),g,tsg,ntsg)
				if hanchk then break end
			end
			if not hanchk then return false end
		end
	end
	g:Sub(rg)
	ntsg:AddCard(c)
	sg:AddCard(c)
	local tsg_count=#tsg
	local ntsg_count=#ntsg
	if max and (tsg_count+ntsg_count)>max then
		res = false
	elseif ntsg_count<min2 then
		res=g:IsExists(Synchro.CheckP32,1,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif ntsg_count<max2 then
		res=g:IsExists(Synchro.CheckP32,1,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
			or ((not min or (tsg_count+ntsg_count)>=min) and (not req2 or req2(ntsg,sc,tp)) and (not reqm or reqm(sg,sc,tp))
				and ntsg:IsExists(Synchro.NonTunerFilter,ntsg_count,nil,f2,sub2,sc,tp)
				and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,sc,tp))
	else
		res=(not min or (tsg_count+ntsg_count)>=min) and (not req2 or req2(ntsg,sc,tp)) and (not reqm or reqm(sg,sc,tp))
			and ntsg:IsExists(Synchro.NonTunerFilter,ntsg_count,nil,f2,sub2,sc,tp)
			and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,sc,tp)
	end
	g:Merge(rg)
	ntsg:RemoveCard(c)
	sg:RemoveCard(c)
	if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
		Duel.AssumeReset()
	end
	return res
end
function Synchro.CheckP41(c,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	local res
	local trg=Group.CreateGroup()
	local ntrg=Group.CreateGroup()
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg1=tg:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		local sg2=ntg:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		trg:Merge(sg1)
		ntrg:Merge(sg2)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	if not mgchk then
		do
			local hanchk=true
			for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				local tgchk=te:GetTarget()
				local trg2,ntrg2
				hanchk,trg2,ntrg2=tgchk(te,c,sg,tg,ntg,tsg,ntsg)
				if hanchk then
					trg:Merge(trg2)
					ntrg:Merge(ntrg2)
					break
				end
			end
			if not hanchk then return false end
		end
		for tc in sg:Iter() do
			local hanchk=true
			for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				hanchk=te:GetTarget()(te,nil,sg,tg,ntg,tsg,ntsg)
				if hanchk then break end
			end
			if not hanchk then return false end
		end
	end
	tg:Sub(trg)
	ntg:Sub(ntrg)
	tsg:AddCard(c)
	sg:AddCard(c)
	local tsg_count=#tsg
	if max and (tsg_count>max or (max-tsg_count)<min2) then
		res = false
	elseif max and (max-tsg_count)==min2 then
		res=(not req1 or req1(tsg,sc,tp))
			and ntg:IsExists(Synchro.CheckP42,1,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif tsg_count<min1 then
		res=tg:IsExists(Synchro.CheckP41,1,sg,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif tsg_count<max1 then
		res=tg:IsExists(Synchro.CheckP41,1,sg,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
			or ((not req1 or req1(tsg,sc,tp)) and ntg:IsExists(Synchro.CheckP42,1,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max))
	else
		res=(not req1 or req1(tsg,sc,tp))
			and ntg:IsExists(Synchro.CheckP42,1,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	end
	tg:Merge(trg)
	ntg:Merge(ntrg)
	tsg:RemoveCard(c)
	sg:RemoveCard(c)
	return res
end
function Synchro.CheckP42(c,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	local res
	local ntrg=Group.CreateGroup()
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg2=ntg:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		ntrg:Merge(sg2)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	if not mgchk then
		do
			local hanchk=true
			for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				local tgchk=te:GetTarget()
				local trg2,ntrg2
				hanchk,trg2,ntrg2=tgchk(te,c,sg,Group.CreateGroup(),ntg,tsg,ntsg)
				if hanchk then
					ntrg:Merge(ntrg2)
					break
				end
			end
			if not hanchk then return false end
		end
		for tc in sg:Iter() do
			local hanchk=true
			for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
				hanchk=te:GetTarget()(te,nil,sg,Group.CreateGroup(),ntg,tsg,ntsg)
				if hanchk then break end
			end
			if not hanchk then return false end
		end
	end
	ntg:Sub(ntrg)
	ntsg:AddCard(c)
	sg:AddCard(c)
	local tsg_count=#tsg
	local ntsg_count=#ntsg
	if max and (tsg_count+ntsg_count)>max then
		res = false
	elseif ntsg_count<min2 then
		res=ntg:IsExists(Synchro.CheckP42,1,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
	elseif ntsg_count<max2 then
		res=ntg:IsExists(Synchro.CheckP42,1,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,sc,tp,pg,mgchk,min,max)
			or ((not min or (tsg_count+ntsg_count)>=min) and (not req2 or req2(ntsg,sc,tp)) and (not reqm or reqm(sg,sc,tp))
				and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,sc,tp))
	else
		res=(not min or (tsg_count+ntsg_count)>=min) and (not req2 or req2(ntsg,sc,tp)) and (not reqm or reqm(sg,sc,tp))
			and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,sc,tp)
	end
	ntg:Merge(ntrg)
	ntsg:RemoveCard(c)
	sg:RemoveCard(c)
	return res
end
function Synchro.CheckLabel(c,label)
	local eff=c:GetCardEffect(EFFECT_HAND_SYNCHRO)
	return eff and eff:GetLabel()==label
end
function Synchro.CheckHand(c,sg)
	local teg={c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}
	if #teg==0 then return false end
	for _,te in ipairs(teg) do
		if sg:IsExists(Synchro.CheckLabel,1,c,te:GetLabel()) then return false end
	end
	return true
end
function Synchro.CheckP43(tsg,ntsg,sg,lv,sc,tp)
	if sg:IsExists(Synchro.CheckHand,1,nil,sg) then return false end
	local lvchk=false
	for tc in sg:Iter() do
		for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MATERIAL_CUSTOM)}) do
			local op=te:GetOperation()
			local ok,tlvchk=op(te,tsg,ntsg,sg,lv,sc,tp)
			if not ok then return false end
			lvchk=lvchk or tlvchk
		end
	end
	return (not Synchro.CheckAdditional or Synchro.CheckAdditional(tp,sg,sc))
	and (lvchk or sg:CheckWithSumEqual(Card.GetSynchroLevel,lv,#sg,#sg,sc))
	and ((sc:IsLocation(LOCATION_EXTRA) and Duel.GetLocationCountFromEx(tp,tp,sg,sc)>0)
		or (not sc:IsLocation(LOCATION_EXTRA) and Duel.GetMZoneCount(tp,sg,tp)>0))
end
function Synchro.Target(f1,min1,max1,f2,min2,max2,sub1,sub2,req1,req2,reqm)
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,c,smat,mg,min,max)
				local sg=Group.CreateGroup()
				local lv=c:GetLevel()
				local mgchk
				local g
				local dg
				if mg then
					mgchk=true
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
				else
					mgchk=false
					local function synchmatfilter(mc)
						local handmatfilter=mc:IsHasEffect(EFFECT_SYNCHRO_MAT_FROM_HAND)
						local handmatvalue=nil
						if handmatfilter then handmatvalue=handmatfilter:GetValue() end
						return (mc:IsLocation(LOCATION_MZONE) and mc:IsFaceup()
							and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)))
							or (handmatfilter and handmatfilter:CheckCountLimit(tp) and handmatvalue(handmatfilter,mc,c))
					end
					dg=Duel.GetMatchingGroup(synchmatfilter,tp,LOCATION_MZONE|LOCATION_HAND,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
				end
				g:Remove(function(c,sc)return c:GetSynchroLevel(sc) < 1 end,nil,c)
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if smat then
					pg:Merge(smat)
					g:Merge(smat)
				end
				local function can_be_tuner_filter(mc)
					local can_be_tuner_eff=mc:IsHasEffect(EFFECT_CAN_BE_TUNER)
					if can_be_tuner_eff==nil then return false end
					local can_be_tuner_eff_value=can_be_tuner_eff:GetValue()
					return (can_be_tuner_eff_value==nil or type(can_be_tuner_eff_value)=="number" or can_be_tuner_eff_value(can_be_tuner_eff,mc,c,g))
						and (not f1 or f1(mc,c,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp))
				end
				if sub1 then
					sub1=aux.OR(sub1,can_be_tuner_filter)
				else
					sub1=can_be_tuner_filter
				end
				local tg
				local ntg
				if mgchk then
					tg=g:Filter(Synchro.TunerFilter,nil,f1,sub1,c,tp)
					ntg=g:Filter(Synchro.NonTunerFilter,nil,f2,sub2,c,tp)
				else
					tg=g:Filter(Synchro.TunerFilter,nil,f1,sub1,c,tp)
					ntg=g:Filter(Synchro.NonTunerFilter,nil,f2,sub2,c,tp)
					local thg=tg:Filter(Card.IsHasEffect,nil,EFFECT_HAND_SYNCHRO)
					thg:Merge(ntg:Filter(Card.IsHasEffect,nil,EFFECT_HAND_SYNCHRO))
					local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
					for thc in aux.Next(thg) do
						local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
						local val=te:GetValue()
						local thag=hg:Filter(function(mc) return Synchro.TunerFilter(mc,f1,sub1,c,tp) and val(te,mc,c) end,nil) --tuner
						local nthag=hg:Filter(function(mc) return Synchro.NonTunerFilter(mc,f2,sub2,c,tp) and val(te,mc,c) end,nil) --non-tuner
						tg:Merge(thag)
						ntg:Merge(nthag)
					end
				end
				local lv=c:GetLevel()
				local tsg=Group.CreateGroup()
				local selectedastuner=Group.CreateGroup()
				if g:IsExists(Synchro.CheckFilterChk,1,nil,f1,f2,sub1,sub2,c,tp) then
					local ntsg=Group.CreateGroup()
					local tune=true
					local g2=Group.CreateGroup()
					while #ntsg<max2 do
						local cancel=false
						local finish=false
						if tune then
							cancel=not mgchk and Duel.IsSummonCancelable() and #tsg==0
							local g3=ntg:Filter(Synchro.CheckP32,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							g2=g:Filter(Synchro.CheckP31,sg,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g3>0 and #tsg>=min1 and tsg:IsExists(Synchro.TunerFilter,#tsg,nil,f1,sub1,c,tp) and (not req1 or req1(tsg,c,tp)) then
								g2:Merge(g3)
							end
							Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
							local tc=Group.SelectUnselect(g2,sg,tp,false,cancel)
							if not tc then
								if #tsg>=min1 and tsg:IsExists(Synchro.TunerFilter,#tsg,nil,f1,sub1,c,tp) and (not req1 or req1(tsg,c,tp))
									and ntg:Filter(Synchro.CheckP32,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max):GetCount()>0 then tune=false
								else
									return false
								end
							end
							if not sg:IsContains(tc) then
								if g3:IsContains(tc) then
									ntsg:AddCard(tc)
									tune = false
								else
									tsg:AddCard(tc)
								end
								selectedastuner:AddCard(tc)
								sg:AddCard(tc)
								for _, te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
									local val=te:GetValue()
									for mc in g:Iter() do
										val(te,mc)
									end
								end
							else
								selectedastuner:RemoveCard(tc)
								tsg:RemoveCard(tc)
								sg:RemoveCard(tc)
								if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
									Duel.AssumeReset()
								end
							end
							if g:FilterCount(Synchro.CheckP31,sg,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)==0 or #tsg>=max1 then
								tune=false
							end
						else
							if (#ntsg>=min2 and (not req2 or req2(ntsg,c,tp)) and (not reqm or reqm(sg,c,tp))
								and ntsg:IsExists(Synchro.NonTunerFilter,#ntsg,nil,f2,sub2,c,tp)
								and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,c,tp)) then
									finish=true
							end
							cancel = (not mgchk and Duel.IsSummonCancelable()) and #sg==0
							g2=g:Filter(Synchro.CheckP32,sg,g,tsg,ntsg,sg,f2,sub2,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g2==0 then break end
							local g3=g:Filter(Synchro.CheckP31,sg,g,tsg,ntsg,sg,f1,sub1,f2,sub2,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g3>0 and #(ntsg-selectedastuner)==0 and #tsg<max1 then
								g2:Merge(g3)
							end
							Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
							local tc=Group.SelectUnselect(g2,sg,tp,finish,cancel)
							if not tc then
								if #ntsg>=min2 and (not req2 or req2(ntsg,c,tp)) and (not reqm or reqm(sg,c,tp))
									and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,c,tp) then break end
								return false
							end
							if not selectedastuner:IsContains(tc) then
								if not sg:IsContains(tc) then
									ntsg:AddCard(tc)
									sg:AddCard(tc)
									for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
										local val=te:GetValue()
										for mc in g:Iter() do
											val(te,mc)
										end
									end
								else
									ntsg:RemoveCard(tc)
									sg:RemoveCard(tc)
									if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
										Duel.AssumeReset()
									end
								end
							elseif #(ntsg-selectedastuner)==0 then
								tune=true
								selectedastuner:RemoveCard(tc)
								ntsg:RemoveCard(tc)
								tsg:RemoveCard(tc)
								sg:RemoveCard(tc)
							end
						end
					end
					Duel.AssumeReset()
				else
					local ntsg=Group.CreateGroup()
					local tune=true
					local g2=Group.CreateGroup()
					while #ntsg<max2 do
						local cancel=false
						local finish=false
						if tune then
							cancel=not mgchk and Duel.IsSummonCancelable() and #tsg==0
							local g3=ntg:Filter(Synchro.CheckP42,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							g2=tg:Filter(Synchro.CheckP41,sg,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g3>0 and #tsg>=min1 and (not req1 or req1(tsg,c,tp)) then
								g2:Merge(g3)
							end
							Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
							local tc=Group.SelectUnselect(g2,sg,tp,finish,cancel)
							if not tc then
								if #tsg>=min1 and (not req1 or req1(tsg,c,tp))
									and ntg:Filter(Synchro.CheckP42,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max):GetCount()>0 then tune=false
								else
									return false
								end
							else
								if not sg:IsContains(tc) then
									if g3:IsContains(tc) then
										ntsg:AddCard(tc)
										tune = false
									else
										tsg:AddCard(tc)
									end
									selectedastuner:AddCard(tc)
									sg:AddCard(tc)
								else
									selectedastuner:RemoveCard(tc)
									tsg:RemoveCard(tc)
									sg:RemoveCard(tc)
								end
							end
							if tg:FilterCount(Synchro.CheckP41,sg,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)==0 or #tsg>=max1 then
								tune=false
							end
						else
							if #ntsg>=min2 and (not req2 or req2(ntsg,c,tp)) and (not reqm or reqm(sg,c,tp))
								and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,c,tp) then
								finish=true
							end
							cancel=not mgchk and Duel.IsSummonCancelable() and #sg==0
							g2=ntg:Filter(Synchro.CheckP42,sg,ntg,tsg,ntsg,sg,min2,max2,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g2==0 then break end
							local g3=tg:Filter(Synchro.CheckP41,sg,tg,ntg,tsg,ntsg,sg,min1,max1,min2,max2,req1,req2,reqm,lv,c,tp,pg,mgchk,min,max)
							if #g3>0 and #(ntsg-selectedastuner)==0 and #tsg<max1 then
								g2:Merge(g3)
							end
							Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
							local tc=Group.SelectUnselect(g2,sg,tp,finish,cancel)
							if not tc then
								if #ntsg>=min2 and (not req2 or req2(ntsg,c,tp)) and (not reqm or reqm(sg,c,tp))
									and sg:Includes(pg) and Synchro.CheckP43(tsg,ntsg,sg,lv,c,tp) then break end
								return false
							end
							if not selectedastuner:IsContains(tc) then
								if not sg:IsContains(tc) then
									ntsg:AddCard(tc)
									sg:AddCard(tc)
								else
									ntsg:RemoveCard(tc)
									sg:RemoveCard(tc)
								end
							elseif #(ntsg-selectedastuner)==0 then
								tune=true
								selectedastuner:RemoveCard(tc)
								ntsg:RemoveCard(tc)
								tsg:RemoveCard(tc)
								sg:RemoveCard(tc)
							end
						end
					end
				end
				local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				if sg then
					local subtsg=tsg:Filter(function(_c) return sub1 and sub1(_c,c,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) and ((f1 and not f1(_c,c,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp)) or not _c:IsType(TYPE_TUNER)) end,nil)
					local subc=subtsg:GetFirst()
					while subc do
						local e1=Effect.CreateEffect(c)
						e1:SetType(EFFECT_TYPE_SINGLE)
						e1:SetCode(EFFECT_ADD_TYPE)
						e1:SetValue(TYPE_TUNER)
						e1:SetReset(RESET_EVENT+RESETS_STANDARD)
						subc:RegisterEffect(e1,true)
						subc=subtsg:GetNext()
					end
					sg:KeepAlive()
					e:SetLabelObject(sg)
					return true
				else return false end
			end
end
Synchro.Send=0
function Auxiliary.TatsunecroFilter(c)
	return c:GetFlagEffect(3096468)~=0
end
function Synchro.Operation(e,tp,eg,ep,ev,re,r,rp,c,smat,mg)
	local g=e:GetLabelObject()
	c:SetMaterial(g)
	--Execute the operation function of the Synchro Monster's "EFFECT_MATERIAL_CHECK" effect, if it exists ("Cupid Pitch")
	local mat_check_eff=c:IsHasEffect(EFFECT_MATERIAL_CHECK)
	if mat_check_eff then
		local mat_check_op=mat_check_eff:GetOperation()
		if mat_check_op then mat_check_op(mat_check_eff,c) end
	end
	--Use up the count limit of any "EFFECT_SYNCHRO_MAT_FROM_HAND" effect in the material group ("Revolution Synchron")
	for mc in g:Iter() do
		local handmatfilter=mc:IsHasEffect(EFFECT_SYNCHRO_MAT_FROM_HAND)
		if handmatfilter and handmatfilter:GetValue(handmatfilter,mc,c) then
			handmatfilter:UseCountLimit(tp)
		end
	end
	local tg=g:Filter(Auxiliary.TatsunecroFilter,nil)
	if #tg>0 then
		Synchro.Send=2
		for tc in aux.Next(tg) do tc:ResetFlagEffect(3096468) end
	end
	if Synchro.Send==1 then
		Duel.SendtoGrave(g,REASON_MATERIAL+REASON_SYNCHRO+REASON_RETURN)
	elseif Synchro.Send==2 then
		Duel.Remove(g,POS_FACEUP,REASON_MATERIAL+REASON_SYNCHRO)
	elseif Synchro.Send==3 then
		Duel.Remove(g,POS_FACEDOWN,REASON_MATERIAL+REASON_SYNCHRO)
	elseif Synchro.Send==4 then
		Duel.SendtoHand(g,nil,REASON_MATERIAL+REASON_SYNCHRO)
	elseif Synchro.Send==5 then
		Duel.SendtoDeck(g,nil,SEQ_DECKSHUFFLE,REASON_MATERIAL+REASON_SYNCHRO)
	elseif Synchro.Send==6 then
		Duel.Destroy(g,REASON_MATERIAL+REASON_SYNCHRO)
	else
		Duel.SendtoGrave(g,REASON_MATERIAL+REASON_SYNCHRO)
	end
	Synchro.Send=0
	Synchro.CheckAdditional=nil
	g:DeleteGroup()
end

--Synchro monster, Majestic
function Synchro.AddMajesticProcedure(c,f1,cbt1,f2,cbt2,f3,cbt3,...)
	--parameters: function, can be tuner, reqm
	if c.synchro_type==nil then
		local mt=c:GetMetatable()
		mt.synchro_type=2
		mt.synchro_parameters={f1,cbt1,f2,cbt2,f3,cbt3,...}
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetDescription(1172)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetRange(LOCATION_EXTRA)
	e1:SetCondition(Synchro.MajesticCondition(f1,cbt1,f2,cbt2,f3,cbt3,...))
	e1:SetTarget(Synchro.MajesticTarget(f1,cbt1,f2,cbt2,f3,cbt3,...))
	e1:SetOperation(Synchro.Operation)
	e1:SetValue(SUMMON_TYPE_SYNCHRO)
	c:RegisterEffect(e1)
	return e1
end
function Synchro.MajesticCheck1(c,g,sg,card1,card2,card3,lv,sc,tp,pg,f1,cbt1,f2,cbt2,f3,cbt3,...)
	local res
	local rg=Group.CreateGroup()
	for _,te in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
		local val=te:GetValue()
		local tg=g:Filter(function(mc) return val(te,mc) end,nil)
	end
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg1=g:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		rg:Merge(sg1)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	do
		local hanchk=true
		for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
			local tgchk=te:GetTarget()
			local trg,ntrg2
			hanchk,trg,ntrg2=tgchk(te,c,sg,g,g,sg,sg)
			if hanchk then
				rg:Merge(trg)
				break
			end
		end
		if not hanchk then return false end
	end
	for tc in sg:Iter() do
		local hanchk=true
		for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
			hanchk=te:GetTarget()(te,nil,sg,g,g,sg,sg)
			if hanchk then break end
		end
		if not hanchk then return false end
	end
	g:Sub(rg)
	sg:AddCard(c)
	if not card1 then
		card1=c
	elseif not card2 then
		card2=c
	else
		card3=c
	end
	if #sg<3 then
		res=g:IsExists(Synchro.MajesticCheck1,1,sg,g,sg,card1,card2,card3,lv,sc,tp,pg,f1,cbt1,f2,cbt2,f3,cbt3,...)
	else
		res=sg:Includes(pg) and Synchro.MajesticCheck2(sg,card1,card2,card3,lv,sc,tp,f1,cbt1,f2,cbt2,f3,cbt3,...)
	end
	g:Merge(rg)
	sg:RemoveCard(c)
	if card3 then
		card3=nil
	elseif card2 then
		card2=nil
	else
		card1=nil
	end
	if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
		Duel.AssumeReset()
	end
	return res
end
function Synchro.MajesticCheck2(sg,card1,card2,card3,lv,sc,tp,f1,cbt1,f2,cbt2,f3,cbt3,...)
	if sg:IsExists(Synchro.CheckHand,1,nil,sg) then return false end
	local reqm={...}
	local tunechk=false
	if not f1(card1,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) or not f2(card2,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) or not f3(card3,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) then return false end
	if cbt1 and card1:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) then tunechk=true end
	if cbt2 and card2:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) then tunechk=true end
	if cbt3 and card3:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) then tunechk=true end
	if not tunechk then return false end
	local lvchk=false
	for _,reqmat in ipairs(reqm) do
		if not reqmat(sg,sc,tp) then return false end
	end
	for tc in sg:Iter() do
		for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MATERIAL_CUSTOM)}) do
			local op=te:GetOperation()
			local ok,tlvchk=op(te,Group.CreateGroup(),Group.CreateGroup(),sg,lv,sc,tp)
			if not ok then return false end
			lvchk=lvchk or tlvchk
		end
	end
	if (not lvchk and not sg:CheckWithSumEqual(Card.GetSynchroLevel,lv,#sg,#sg,sc))
		or (Synchro.CheckAdditional and not Synchro.CheckAdditional(tp,sg,sc)) then return false end
	if sc:IsLocation(LOCATION_EXTRA) then
		return Duel.GetLocationCountFromEx(tp,tp,sg,sc)>0
	else
		return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 or Duel.GetMZoneCount(tp,sg,tp)>0
	end
end
function Synchro.MajesticCondition(f1,cbt1,f2,cbt2,f3,cbt3,...)
	local t={...}
	return	function(e,c,smat,mg,min,max)
				if c==nil then return true end
				if (min and min>3) or (max and max<3) then return false end
				local tp=c:GetControler()
				local lv=c:GetLevel()
				local g
				local mgchk
				local dg
				if mg then
					mgchk=true
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
				else
					mgchk=false
					dg=Duel.GetMatchingGroup(function(mc) return mc:IsFaceup() and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)) end,tp,LOCATION_MZONE,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
				end
				g:Remove(function(c,sc)return c:GetSynchroLevel(sc) < 1 end,nil,c)
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if not g:Includes(pg) or pg:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
				if smat then
					if smat:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
					pg:Merge(smat)
					g:Merge(smat)
				end
				if not mgchk then
					local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
					local thg=Group.CreateGroup()
					for thc in g:Iter() do
						local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
						if te then
							local val=te:GetValue()
							local ag=hg:Filter(function(mc) return val(te,mc,c) end,nil) --tuner
							thg:Merge(ag)
						end
					end
					g:Merge(thg)
				end
				local res=g:IsExists(Synchro.MajesticCheck1,1,nil,g,Group.CreateGroup(),card1,card2,card3,lv,c,tp,pg,f1,cbt1,f2,cbt2,f3,cbt3,table.unpack(t))
				local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				Duel.AssumeReset()
				return res
			end
end
function Synchro.MajesticTarget(f1,cbt1,f2,cbt2,f3,cbt3,...)
	local t={...}
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,c,smat,mg,min,max)
				if (min and min>3) or (max and max<3) then return false end
				local sg=Group.CreateGroup()
				local lv=c:GetLevel()
				local mgchk
				local dg
				local g
				if mg then
					mgchk=true
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
				else
					mgchk=false
					dg=Duel.GetMatchingGroup(function(mc) return mc:IsFaceup() and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)) end,tp,LOCATION_MZONE,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
				end
				g:Remove(function(c,sc)return c:GetSynchroLevel(sc) < 1 end,nil,c)
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if smat then
					pg:Merge(smat)
					g:Merge(smat)
				end
				if not mgchk then
					local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
					local thg=Group.CreateGroup()
					for thc in g:Iter() do
						local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
						if te then
							local val=te:GetValue()
							local ag=hg:Filter(function(mc) return val(te,mc,c) end,nil)
							thg:Merge(ag)
						end
					end
					g:Merge(thg)
				end
				local lv=c:GetLevel()
				local card1=nil
				local card2=nil
				local card3=nil
				local cancel=not mgchk and Duel.IsSummonCancelable()
				while #sg<3 do
					local g2=g:Filter(Synchro.MajesticCheck1,sg,g,sg,card1,card2,card3,lv,c,tp,pg,f1,cbt1,f2,cbt2,f3,cbt3,table.unpack(t))
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
					local tc=Group.SelectUnselect(g2,sg,tp,false,cancel)
					if not tc then return false end
					if not sg:IsContains(tc) then
						sg:AddCard(tc)
						for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
							local val=te:GetValue()
							for mc in g:Iter() do
								val(te,mc)
							end
						end
						if not card1 then
							card1=tc
						elseif not card2 then
							card2=tc
						else
							card3=tc
						end
					else
						local rem=false
						if card3 and tc==card3 then
							card3=nil
							rem=true
						elseif not card3 and card2 and tc==card2 then
							card2=nil
							rem=true
						elseif not card3 and not card2 and card1 and tc==card1 then
							card1=nil
							rem=true
						end
						if rem then
							sg:RemoveCard(tc)
							if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
								Duel.AssumeReset()
							end
						end
					end
				end
				Duel.AssumeReset()
				local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				if sg then
					sg:KeepAlive()
					e:SetLabelObject(sg)
					return true
				else return false end
			end
end

--Dark Synchro monster
function Synchro.AddDarkSynchroProcedure(c,f1,f2,plv,nlv,...)
	--functions, default/dark wave level, reqm
	if c.synchro_type==nil then
		local mt=c:GetMetatable()
		mt.synchro_type=3
		mt.synchro_parameters={f1,f2,plv,nlv,...}
	end
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetDescription(1172)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetRange(LOCATION_EXTRA)
	e1:SetCondition(Synchro.DarkCondition(f1,f2,plv,nlv,...))
	e1:SetTarget(Synchro.DarkTarget(f1,f2,plv,nlv,...))
	e1:SetOperation(Synchro.Operation)
	e1:SetValue(SUMMON_TYPE_SYNCHRO)
	c:RegisterEffect(e1)
	return e1
end
function Synchro.DarkCheck1(c,g,sg,card1,card2,plv,nlv,sc,tp,pg,f1,f2,...)
	local res
	local rg=Group.CreateGroup()
	for _,te in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
		local val=te:GetValue()
		for mc in g:Iter() do
			val(te,mc)
		end
	end
	--c has the synchro limit
	for _,f in ipairs({c:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
		if sg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then return false end
		local sg1=g:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		rg:Merge(sg1)
	end
	--A card in the selected group has the synchro lmit
	for tc in sg:Iter() do
		for _,f in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then return false end
		end
	end
	do
		local hanchk=true
		for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
			local tgchk=te:GetTarget()
			local trg,ntrg2
			hanchk,trg,ntrg2=tgchk(te,c,sg,g,g,sg,sg)
			if hanchk then
				rg:Merge(trg)
				break
			end
		end
		if not hanchk then return false end
	end
	for tc in sg:Iter() do
		local hanchk=true
		for _,te in ipairs({tc:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}) do
			hanchk=te:GetTarget()(te,nil,sg,g,g,sg,sg)
			if hanchk then break end
		end
		if not hanchk then return false end
	end
	g:Sub(rg)
	sg:AddCard(c)
	if not card1 then
		card1=c
	else
		card2=c
	end
	if #sg<2 then
		res=g:IsExists(Synchro.DarkCheck1,1,sg,g,sg,card1,card2,plv,nlv,sc,tp,pg,f1,f2,...)
	else
		res=sg:Includes(pg) and Synchro.DarkCheck2(sg,card1,card2,plv,nlv,sc,tp,f1,f2,...)
	end
	g:Merge(rg)
	sg:RemoveCard(c)
	if card2 then
		card2=nil
	else
		card1=nil
	end
	if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
		Duel.AssumeReset()
	end
	return res
end
function Synchro.DarkCheck2(sg,card1,card2,plv,nlv,sc,tp,f1,f2,...)
	if sg:IsExists(Synchro.CheckHand,1,nil,sg) then return false end
	local reqm={...}
	if (f1 and not f1(card1,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp)) or (f2 and not f2(card2,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp)) or not card2:IsType(TYPE_TUNER,sc,SUMMON_TYPE_SYNCHRO|MATERIAL_SYNCHRO,tp) or not card2:IsSetCard(0x600) then return false end
	local lvchk=false
	for _,reqmat in ipairs(reqm) do
		if not reqmat(sg,sc,tp) then return false end
	end
	for tc in sg:Iter() do
		for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_MATERIAL_CUSTOM)}) do
			local op=te:GetOperation()
			local ok,tlvchk=op(te,Group.CreateGroup(),Group.CreateGroup(),sg,plv,sc,tp,nlv,card1,card2)
			if not ok then return false end
			lvchk=lvchk or tlvchk
		end
	end
	if Synchro.CheckAdditional and not Synchro.CheckAdditional(tp,sg,sc) then return false end
	if sc:IsLocation(LOCATION_EXTRA) then
		if Duel.GetLocationCountFromEx(tp,tp,sg,sc)<=0 then return false end
	else
		if Duel.GetMZoneCount(tp,sg,tp)<=0 then return false end
	end
	if lvchk then return true end
	local ntlv=card1:GetSynchroLevel(sc)
	local ntlv1=ntlv&0xffff
	local ntlv2=ntlv>>16
	local tlv=card2:GetSynchroLevel(sc)
	local tlv1=tlv&0xffff
	local tlv2=tlv>>16
	if card1:GetFlagEffect(100000147)>0 then
		if tlv1==nlv-ntlv1 then return true end
		if (tlv2>0 or card2:IsStatus(STATUS_NO_LEVEL)) and (ntlv2>0 or card1:IsStatus(STATUS_NO_LEVEL)) then
			return tlv2==nlv-ntlv1 or tlv1==nlv-ntlv2 or tlv2==nlv-ntlv2
		elseif tlv2>0 or card2:IsStatus(STATUS_NO_LEVEL) then
			return tlv2==nlv-ntlv1
		elseif ntlv2>0 or card1:IsStatus(STATUS_NO_LEVEL) then
			return tlv1==nlv-ntlv2
		end
		return false
	else
		if tlv1==plv+ntlv1 then return true end
		if (tlv2>0 or card2:IsStatus(STATUS_NO_LEVEL)) and (ntlv2>0 or card1:IsStatus(STATUS_NO_LEVEL)) then
			return tlv2==plv+ntlv1 or tlv1==plv+ntlv2 or tlv2==plv+ntlv2
		elseif tlv2>0 or card2:IsStatus(STATUS_NO_LEVEL) then
			return tlv2==nlv-ntlv1
		elseif ntlv2>0 or card1:IsStatus(STATUS_NO_LEVEL) then
			return tlv1==nlv-ntlv2
		end
		return false
	end
end
function Synchro.DarkCondition(f1,f2,plv,nlv,...)
	local t={...}
	return	function(e,c,smat,mg,min,max)
				if c==nil then return true end
				if (min and min>2) or (max and max<2) then return false end
				local plv=plv
				local nlv=nlv
				if plv==nil then
					plv=c:GetLevel()
				end
				if nlv==nil then
					nlv=plv
				end
				local tp=c:GetControler()
				local g
				local mgchk
				local dg
				if mg then
					mgchk=true
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
				else
					mgchk=false
					dg=Duel.GetMatchingGroup(function(mc) return mc:IsFaceup() and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)) end,tp,LOCATION_MZONE,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
				end
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if not g:Includes(pg) or pg:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
				if smat then
					if smat:IsExists(aux.NOT(Card.IsCanBeSynchroMaterial),1,nil,c) then return false end
					pg:Merge(smat)
					g:Merge(smat)
				end
				if not mgchk then
					local thg=Group.CreateGroup()
					local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
					for thc in g:Iter() do
						local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
						if te then
							local val=te:GetValue()
							local ag=hg:Filter(function(mc) return val(te,mc,c) end,nil) --tuner
							thg:Merge(ag)
						end
					end
					g:Merge(thg)
				end
				local res=g:IsExists(Synchro.DarkCheck1,1,nil,g,Group.CreateGroup(),card1,card2,plv,nlv,c,tp,pg,f1,f2,table.unpack(t))
				local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				Duel.AssumeReset()
				return res
			end
end
function Synchro.DarkTarget(f1,f2,plv,nlv,...)
	local t={...}
	return	function(e,tp,eg,ep,ev,re,r,rp,chk,c,smat,mg,min,max)
				if (min and min>2) or (max and max<2) then return false end
				local sg=Group.CreateGroup()
				local plv=plv
				local nlv=nlv
				if plv==nil then
					plv=c:GetLevel()
				end
				if nlv==nil then
					nlv=plv
				end
				local mgchk
				local g
				local dg
				if mg then
					mgchk=true
					dg=mg
					g=mg:Filter(Card.IsCanBeSynchroMaterial,c,c)
				else
					mgchk=false
					dg=Duel.GetMatchingGroup(function(mc) return mc:IsFaceup() and (mc:IsControler(tp) or mc:IsCanBeSynchroMaterial(c)) end,tp,LOCATION_MZONE,LOCATION_MZONE,c)
					g=dg:Filter(Card.IsCanBeSynchroMaterial,nil,c)
				end
				local pg=Auxiliary.GetMustBeMaterialGroup(tp,dg,tp,c,g,REASON_SYNCHRO)
				if smat then
					pg:Merge(smat)
					g:Merge(smat)
				end
				if not mgchk then
					local thg=Group.CreateGroup()
					local hg=Duel.GetMatchingGroup(Card.IsCanBeSynchroMaterial,tp,LOCATION_HAND+LOCATION_GRAVE,0,c,c)
					for thc in g:Iter() do
						local te=thc:GetCardEffect(EFFECT_HAND_SYNCHRO)
						if te then
							local val=te:GetValue()
							local ag=hg:Filter(function(mc) return val(te,mc,c) end,nil)
							thg:Merge(ag)
						end
					end
					g:Merge(thg)
				end
				local lv=c:GetLevel()
				local card1=nil
				local card2=nil
				local cancel=not mgchk and Duel.IsSummonCancelable()
				while #sg<2 do
					local g2=g:Filter(Synchro.DarkCheck1,sg,g,sg,card1,card2,plv,nlv,c,tp,pg,f1,f2,table.unpack(t))
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SMATERIAL)
					local tc=Group.SelectUnselect(g2,sg,tp,false,cancel)
					if not tc then return false end
					if not sg:IsContains(tc) then
						sg:AddCard(tc)
						for _,te in ipairs({tc:GetCardEffect(EFFECT_SYNCHRO_CHECK)}) do
							local val=te:GetValue()
							for mc in g:Iter() do
								val(te,mc)
							end
						end
						if not card1 then
							card1=tc
						else
							card2=tc
						end
					else
						local rem=false
						if card2 and tc==card2 then
							card2=nil
							rem=true
						elseif not card2 and card1 and tc==card1 then
							card1=nil
							rem=true
						end
						if rem then
							sg:RemoveCard(tc)
							if not sg:IsExists(Card.IsHasEffect,1,nil,EFFECT_SYNCHRO_CHECK) then
								Duel.AssumeReset()
							end
						end
					end
				end
				Duel.AssumeReset()
				local hg=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_GRAVE,0,nil,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				aux.ResetEffects(hg,EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
				if sg then
					sg:KeepAlive()
					e:SetLabelObject(sg)
					return true
				else return false end
			end
end

function Synchro.CreateHandMaterialEffect(c,id,material_filter,synchro_filter,banish_mats,rc)
	local function matfilter1(c)
		local effs={c:GetCardEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)}
		for _,te in ipairs(effs) do
			if te:GetLabel()~=id then return false end
		end
		return #effs>0
	end

	local function matfilter2(c)
		if c:IsHasEffect(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK) then return false end
		for _,te in ipairs({c:GetCardEffect(EFFECT_HAND_SYNCHRO)}) do
			if te:GetLabel()==id then return true end
		end
		return false
	end

	local function synchktg(e,c,sg,tg,ntg,tsg,ntsg)
		if not c then return true end
		if sg:IsExists(matfilter1,1,c) then return false end
		if not (tg:IsExists(matfilter2,1,c) or ntg:IsExists(matfilter2,1,c) or sg:IsExists(matfilter2,1,c)) then return false end
		local trg=tg:Filter(matfilter1,nil)
		local ntrg=ntg:Filter(matfilter1,nil)
		return true,trg,ntrg
	end

	local function synval(e,c,sc)
		if not c:IsLocation(LOCATION_HAND)
			or (material_filter and not material_filter(c))
			or (synchro_filter and not synchro_filter(sc)) then return false end
		local e1=Effect.CreateEffect(e:GetHandler())
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_HAND_SYNCHRO+EFFECT_SYNCHRO_CHECK)
		e1:SetLabel(id)
		e1:SetTarget(synchktg)
		c:RegisterEffect(e1)
		if banish_mats then c:RegisterFlagEffect(id,RESET_EVENT|RESETS_STANDARD,0,1) end
		return true
	end

	local e1=Effect.CreateEffect(rc or c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_SINGLE_RANGE+EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_HAND_SYNCHRO)
	e1:SetRange(LOCATION_MZONE)
	e1:SetLabel(id)
	e1:SetValue(synval)
	return e1
end

function Synchro.AddHandMaterialEffect(c,...)
	local e1=Synchro.CreateHandMaterialEffect(c,...)
	c:RegisterEffect(e1)
	return e1
end
`,tn=`--Procedure for Union monster equip/unequip
--c: Union monster
--f: Potential targets
--oldequip: Uses old rules for number of monster equiped (A monster can only by equipped with 1 Union monster at a time.)
--oldprotect: Uses old rules for destroy replacement (If the equipped monster would be destroyed, destroy this card instead.)
function Auxiliary.AddUnionProcedure(c,f,oldequip,oldprotect)
	if oldprotect == nil then oldprotect = oldequip end
	--equip
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(1068)
	e1:SetCategory(CATEGORY_EQUIP)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTarget(Auxiliary.UnionTarget(f,oldequip))
	e1:SetOperation(Auxiliary.UnionOperation(f))
	c:RegisterEffect(e1)
	--unequip
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(2)
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_SZONE)
	if oldequip then
		e2:SetCondition(Auxiliary.IsUnionState)
	else
		e2:SetCondition(function(e) return e:GetHandler():GetEquipTarget()end)
	end
	e2:SetTarget(Auxiliary.UnionSumTarget(oldequip))
	e2:SetOperation(Auxiliary.UnionSumOperation(oldequip))
	c:RegisterEffect(e2)
	--destroy sub
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_EQUIP)
	e3:SetProperty(EFFECT_FLAG_IGNORE_IMMUNE)
	e3:SetCode(EFFECT_DESTROY_SUBSTITUTE)
	if oldprotect then
		e3:SetCondition(Auxiliary.IsUnionState)
	else
		e3:SetCondition(function(e) return e:GetHandler():GetEquipTarget()end)
	end
	e3:SetValue(Auxiliary.UnionReplace(oldprotect))
	c:RegisterEffect(e3)
	--eqlimit
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_SINGLE)
	e4:SetCode(EFFECT_UNION_LIMIT)
	e4:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e4:SetValue(Auxiliary.UnionLimit(f))
	c:RegisterEffect(e4)
	--auxiliary function compatibility
	if oldequip then
		local m=c:GetMetatable()
		m.old_union=true
	end
end
function Auxiliary.UnionFilter(c,f,oldrule)
	local ct1,ct2=c:GetUnionCount()
	if c:IsFaceup() and (not f or f(c)) then
		if oldrule then
			return ct1==0
		else
			return ct2==0
		end
	else
		return false
	end
end
function Auxiliary.UnionTarget(f,oldrule)
	return function (e,tp,eg,ep,ev,re,r,rp,chk,chkc)
		local c=e:GetHandler()
		local code=c:GetOriginalCode()
		if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsControler(tp) and Auxiliary.UnionFilter(c,f,oldrule) end
		if chk==0 then return e:GetHandler():GetFlagEffect(code)==0 and Duel.GetLocationCount(tp,LOCATION_SZONE)>0
			and Duel.IsExistingTarget(Auxiliary.UnionFilter,tp,LOCATION_MZONE,0,1,c,f,oldrule) end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
		local g=Duel.SelectTarget(tp,Auxiliary.UnionFilter,tp,LOCATION_MZONE,0,1,1,c,f,oldrule)
		Duel.SetOperationInfo(0,CATEGORY_EQUIP,g,1,0,0)
		c:RegisterFlagEffect(code,RESET_EVENT+(RESETS_STANDARD-RESET_TOFIELD-RESET_LEAVE)+RESET_PHASE+PHASE_END,0,1)
	end
end
function Auxiliary.UnionOperation(f)
	return function (e,tp,eg,ep,ev,re,r,rp)
		local c=e:GetHandler()
		local tc=Duel.GetFirstTarget()
		if not c:IsRelateToEffect(e) or c:IsFacedown() then return end
		if not tc:IsRelateToEffect(e) or (f and not f(tc)) then
			Duel.SendtoGrave(c,REASON_EFFECT)
			return
		end
		if not Duel.Equip(tp,c,tc,false) then return end
		aux.SetUnionState(c)
	end
end
function Auxiliary.UnionSumTarget(oldrule)
	return function (e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		local code=c:GetOriginalCode()
		local pos=POS_FACEUP
		if oldrule then pos=POS_FACEUP_ATTACK end
		if chk==0 then return c:GetFlagEffect(code)==0 and Duel.GetLocationCount(tp,LOCATION_MZONE)>0
			and e:GetHandler():IsCanBeSpecialSummoned(e,0,tp,true,false,pos) end
		Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,0,0)
		c:RegisterFlagEffect(code,RESET_EVENT+(RESETS_STANDARD-RESET_TOFIELD-RESET_LEAVE)+RESET_PHASE+PHASE_END,0,1)
	end
end
function Auxiliary.UnionSumOperation(oldrule)
	return function (e,tp,eg,ep,ev,re,r,rp)
		local c=e:GetHandler()
		if not c:IsRelateToEffect(e) then return end
		local pos=POS_FACEUP
		if oldrule then pos=POS_FACEUP_ATTACK end
		if Duel.SpecialSummon(c,0,tp,tp,true,false,pos)==0 and Duel.GetLocationCount(tp,LOCATION_MZONE)<=0
			and c:IsCanBeSpecialSummoned(e,0,tp,true,false,pos) then
			Duel.SendtoGrave(c,REASON_RULE)
		end
	end
end
function Auxiliary.UnionReplace(oldrule)
	return function (e,re,r,rp)
		if oldrule then
			return (r&REASON_BATTLE)~=0
		else
			return (r&REASON_BATTLE)~=0 or (r&REASON_EFFECT)~=0
		end
	end
end
function Auxiliary.UnionLimit(f)
	return function (e,c)
		return (not f or f(c)) or e:GetHandler():GetEquipTarget()==c
	end
end
function Auxiliary.IsUnionState(effect)
	local c=effect:GetHandler()
	return c:IsHasEffect(EFFECT_UNION_STATUS)
end
function Auxiliary.SetUnionState(c)
	local eset={c:GetCardEffect(EFFECT_UNION_LIMIT)}
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetCode(EFFECT_EQUIP_LIMIT)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e0:SetValue(eset[1]:GetValue())
	e0:SetReset(RESET_EVENT+RESETS_STANDARD)
	c:RegisterEffect(e0)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_UNION_STATUS)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	c:RegisterEffect(e1)
	if c.old_union then
		local e2=e1:Clone()
		e2:SetCode(EFFECT_OLDUNION_STATUS)
		c:RegisterEffect(e2)
	end
end
function Auxiliary.CheckUnionEquip(uc,tc)
	local ct1,ct2=tc:GetUnionCount()
	if uc.old_union then return ct1==0
	else return ct2==0 end
end
`,en=`--Utilities to be added to the core

--[[
	also consider the minimum and maximum Tribute requirements set by the Normal Summon procedures
--]]
Card.GetTributeRequirement=(function()
	local oldfunc=Card.GetTributeRequirement
	return function(c,...)
		if c.min_tribute_req and c.max_tribute_req then
			return c.min_tribute_req,c.max_tribute_req
		else
			return oldfunc(c,...)
		end
	end
end)()

--[[
	update 'Card.IsRelateToEffect' to use 'Card.IsRelateToChain' instead if an activated effect is currently resolving
	fixes the effect relation issues with cards such as "Dramaturge of Despia", "Sacred Fire King Garunix", etc
--]]
Card.IsRelateToEffect=(function()
	local oldfunc=Card.IsRelateToEffect
	return function(c,e,...)
		--use the regular handling if a chain isn't currently resolving or the effect in question isn't an activated effect
		if not (Duel.IsChainSolving() and e:IsActivated()) then
			return oldfunc(c,e,...)
		end
		--if the effect in question is what the core considers the "current effect" then check if the card is related to the current chain link
		if Duel.GetReasonEffect()==e then
			return c:IsRelateToChain(0)
		else
			--otherwise go through all the effects in the chain to find out which one it is
			for chain_link=0,Duel.GetCurrentChain()-1 do
				if Duel.GetChainInfo(chain_link,CHAININFO_TRIGGERING_EFFECT)==e then
					return c:IsRelateToChain(chain_link)
				end
			end
		end
		--if no match is found just use the regular handling
		return oldfunc(c,e,...)
	end
end)()

--[[
	'Duel.GetMatchingGroup' that also filters for 'Card.IsCanBeEffectTarget' using 'Duel.GetReasonEffect()'
--]]
function Duel.GetTargetGroup(filter,player,loc1,loc2,exclusion,...)
	return Duel.GetMatchingGroup(filter,player,loc1,loc2,exclusion,...):Match(Card.IsCanBeEffectTarget,nil,Duel.GetReasonEffect())
end

--[[
	update the "Card.IsAbleToX" functions for location changes to return false if the card is already in that location
--]]
local function card_isableto_update(func,loc)
	return function(card,...)
		return not card:IsLocation(loc) and func(card,...)
	end
end
Card.IsAbleToHand=card_isableto_update(Card.IsAbleToHand,LOCATION_HAND)
Card.IsAbleToDeck=card_isableto_update(Card.IsAbleToDeck,LOCATION_DECK)
Card.IsAbleToExtra=card_isableto_update(Card.IsAbleToExtra,LOCATION_EXTRA)
Card.IsAbleToGrave=card_isableto_update(Card.IsAbleToGrave,LOCATION_GRAVE)
Card.IsAbleToRemove=card_isableto_update(Card.IsAbleToRemove,LOCATION_REMOVED)

--[[
	allow EFFECT_EXTRA_RELEASE_NONSUM effects to work on cards in the Extra Deck
	used by "Duel Evolution - Assault Zone"
	possibly to be expanded on to also include other locations such as the Deck

	will add more comments later
--]]
Duel.GetReleaseGroup=(function()
	local oldfunc=Duel.GetReleaseGroup
	return function(player,use_hand,use_oppo,reason)
		use_hand=use_hand or false
		use_oppo=use_oppo or false
		reason=reason or REASON_COST
		local g=oldfunc(player,use_hand,use_oppo,reason)
		local exg=Duel.GetMatchingGroup(function(c) return c:IsHasEffect(EFFECT_EXTRA_RELEASE_NONSUM) and c:IsReleasable(reason) end,player,LOCATION_EXTRA,0,nil)
		if #exg>0 then
			local re=Duel.GetReasonEffect()
			for exc in exg:Iter() do
				local effs={exc:IsHasEffect(EFFECT_EXTRA_RELEASE_NONSUM)}
				for _,eff in ipairs(effs) do
					local value=eff:GetValue()
					if value==1 or value(eff,re,reason,player) then
						g:AddCard(exc)
					end
				end
			end
		end
		return g
	end
end)()

--[[
	If a non-activated effect allows a monster to be Special Summoned with a different property (e.g. "as a Level X monster") then that different property should be considered when any "cannot summon" type of effects are checked
	("Cockadoodledoo" vs "Evilswarm Ophion" workaround)
--]]
Card.RegisterEffect=(function()
	local oldf=Card.RegisterEffect
	return function(c,e,forced,...)
		local reg_e=oldf(c,e,forced)
		if not reg_e or reg_e<=0 then return reg_e end
		local eff_code=e:GetCode()
		if eff_code==EFFECT_CANNOT_SUMMON or eff_code==EFFECT_CANNOT_SPECIAL_SUMMON then
			local base_tg=e:GetTarget()
			--if there's no target function in the effect then return early
			if not base_tg then return reg_e end
			--change the "cannot (special) summon" effect's target function to execute the specialised "assume" function, if it exists, before returning its regular check
			--as a result when the base target function is executed the relevant assume property call has already happened
			e:SetTarget(function(e,c,sump,sumtype,sumpos,targetp,sum_eff,sum_proc_eff)
						--'sum_proc_eff' exists only if it's a proc effect
						if sum_proc_eff then
							--the label object of the SS proc effect is a table containing a function that when executed calls "Card.AssumeProperty" on the passed card
							local assume_func=sum_proc_eff:GetLabelObject()
							--safety checks incase an SS proc effect has a label object for a different reason
							if assume_func and type(assume_func)=="table"
								and type(assume_func[1])=="function" then
								assume_func[1](c)
							end
						end
						--the summoning effects are always nil for the Normal Summon case
						--manually grab the proc effect and check the sumtype (added a '1' value in the cards' scripts to differentiate it from regular/other Normal Summons)
						if eff_code==EFFECT_CANNOT_SUMMON and sumtype==SUMMON_TYPE_NORMAL+1 then
							local ns_eff=c:IsHasEffect(EFFECT_SUMMON_PROC)
							if ns_eff then
								local assume_func=ns_eff:GetLabelObject()
								--safety checks same as above
								if assume_func and type(assume_func)=="table"
									and type(assume_func[1])=="function" then
									assume_func[1](c)
								end
							end
						end
						--execute the base target function at the end
						return base_tg(e,c,sump,sumtype,sumpos,targetp,sum_eff,sum_proc_eff)
					end)
		end
		return reg_e
	end
end)()
--same functionality as the 'Card' version above but for 'Duel' effects
Duel.RegisterEffect=(function()
	local oldf=Duel.RegisterEffect
	return function(e,player,...)
		local reg_e=oldf(e,player,...)
		local eff_code=e:GetCode()
		if eff_code==EFFECT_CANNOT_SUMMON or eff_code==EFFECT_CANNOT_SPECIAL_SUMMON then
			local base_tg=e:GetTarget()
			if not base_tg then return reg_e end
			e:SetTarget(function(e,c,sump,sumtype,sumpos,targetp,sum_eff,sum_proc_eff)
						if sum_proc_eff then
							local assume_func=sum_proc_eff:GetLabelObject()
							if assume_func and type(assume_func)=="table"
								and type(assume_func[1])=="function" then
								assume_func[1](c)
							end
						end
						if eff_code==EFFECT_CANNOT_SUMMON and sumtype==SUMMON_TYPE_NORMAL+1 then
							local ns_eff=c:IsHasEffect(EFFECT_SUMMON_PROC)
							if ns_eff then
								local assume_func=ns_eff:GetLabelObject()
								if assume_func and type(assume_func)=="table"
									and type(assume_func[1])=="function" then
									assume_func[1](c)
								end
							end
						end
						return base_tg(e,c,sump,sumtype,sumpos,targetp,sum_eff,sum_proc_eff)
					end)
		end
		return reg_e
	end
end)()

--[[
	Allow only 1 Chain to be built if an effect meets its activation condition during hand size adjustment at the end of the End Phase
--]]
do
	--Track if a card is discarded for hand size adjustment
	local hand_adjust_eff=Effect.GlobalEffect()
	hand_adjust_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	hand_adjust_eff:SetCode(EVENT_DISCARD)
	hand_adjust_eff:SetCountLimit(1)
	hand_adjust_eff:SetCondition(function(e,tp,eg,ep,ev,re,r,rp) return (r&REASON_ADJUST)>0 end)
	hand_adjust_eff:SetOperation(function()
				--Track the moment that the Chain starts resolving
				local chain_solving_eff=Effect.GlobalEffect()
				chain_solving_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
				chain_solving_eff:SetCode(EVENT_CHAIN_SOLVING)
				chain_solving_eff:SetCountLimit(1)
				chain_solving_eff:SetOperation(function()
							chain_solving_eff:Reset()
							--Neither player can activate another effect after the first Chain built during hand size adjustment starts resolving
							local cannot_act_eff=Effect.GlobalEffect()
							cannot_act_eff:SetType(EFFECT_TYPE_FIELD)
							cannot_act_eff:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
							cannot_act_eff:SetCode(EFFECT_CANNOT_ACTIVATE)
							cannot_act_eff:SetTargetRange(1,1)
							cannot_act_eff:SetValue(1)
							cannot_act_eff:SetReset(RESET_PHASE|PHASE_END)
							Duel.RegisterEffect(cannot_act_eff,0)
						end)
				chain_solving_eff:SetReset(RESET_PHASE|PHASE_END)
				Duel.RegisterEffect(chain_solving_eff,0)
			end)
	Duel.RegisterEffect(hand_adjust_eff,0)
end

--[[
	If a monster in the Monster Zone is flipped face-down and back up again it shouldn't be treated as a monster that was Summoned that turn
--]]
do
	local function summon_status_filter(c)
		return c:IsFacedown() and c:IsPreviousPosition(POS_FACEUP) and c:IsLocation(LOCATION_MZONE) and c:IsStatus(STATUS_SUMMON_TURN|STATUS_FLIP_SUMMON_TURN|STATUS_SPSUMMON_TURN)
	end

	--Manually set the summon turn statuses to 'false' when a monster is flipped face-down
	local sum_status_eff=Effect.GlobalEffect()
	sum_status_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	sum_status_eff:SetCode(EVENT_CHANGE_POS)
	sum_status_eff:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
				local g=eg:Filter(summon_status_filter,nil)
				for c in g:Iter() do
					c:SetStatus(STATUS_SUMMON_TURN,false)
					c:SetStatus(STATUS_FLIP_SUMMON_TURN,false)
					c:SetStatus(STATUS_SPSUMMON_TURN,false)
					--need to set it to 'true' otherwise it can change its position or be Flip Summoned even though it was Summoned that same turn
					--(probably cuz it's tied to the summon turn statuses)
					c:SetStatus(STATUS_FORM_CHANGED,true)
				end
			end)
	Duel.RegisterEffect(sum_status_eff,0)

	--set the summon turn status to 'false' for any monster that is Normal Set
	--normally that status would cover both Normal Summons and Normal Sets
	--however there's currently no card (that I can find) that cares for a monster that was Normal Set that specific turn
	--until an eventual proper split happens this should fix cases such as "Raidraptor - Vanishing Lanius" or Rush cards
	--that care about being Normal Summoned that turn but not about being Normal Set that turn (e.g. Normal Set --> "Book of Taiyou" --> shouldn't be able to use its effect)
	local set_turn_status_split=Effect.GlobalEffect()
	set_turn_status_split:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	set_turn_status_split:SetCode(EVENT_MSET)
	set_turn_status_split:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
				for c in eg:Iter() do
					c:SetStatus(STATUS_SUMMON_TURN,false)
					--same reason as above
					c:SetStatus(STATUS_FORM_CHANGED,true)
				end
			end)
	Duel.RegisterEffect(set_turn_status_split,0)
end

--[[
	Phase and step functions
	If the optional 'player' parameter is provided it will also check that it's that player's turn
--]]
local function make_base_phase_function(phase)
	return function(player)
		return Duel.GetCurrentPhase()==phase and (player==nil or Duel.IsTurnPlayer(player))
	end
end

Duel.IsDrawPhase=make_base_phase_function(PHASE_DRAW)

Duel.IsStandbyPhase=make_base_phase_function(PHASE_STANDBY)

Duel.IsMainPhase1=make_base_phase_function(PHASE_MAIN1)

Duel.IsStartOfBattlePhase=make_base_phase_function(PHASE_BATTLE_START)
Duel.IsStartStep=Duel.IsStartOfBattlePhase

Duel.IsBattleStep=make_base_phase_function(PHASE_BATTLE_STEP)

Duel.IsDamageCalculation=make_base_phase_function(PHASE_DAMAGE_CAL)

Duel.IsEndOfBattlePhase=make_base_phase_function(PHASE_BATTLE)
Duel.IsEndStep=Duel.IsEndOfBattlePhase

Duel.IsMainPhase2=make_base_phase_function(PHASE_MAIN2)

Duel.IsEndPhase=make_base_phase_function(PHASE_END)

function Duel.IsMainPhase(player)
	local current_phase=Duel.GetCurrentPhase()
	return (current_phase==PHASE_MAIN1 or current_phase==PHASE_MAIN2) and (player==nil or Duel.IsTurnPlayer(player))
end

function Duel.IsBattlePhase(player)
	local current_phase=Duel.GetCurrentPhase()
	return current_phase>=PHASE_BATTLE_START and current_phase<=PHASE_BATTLE and (player==nil or Duel.IsTurnPlayer(player))
end

function Duel.IsDamageStep(player)
	local current_phase=Duel.GetCurrentPhase()
	return (current_phase==PHASE_DAMAGE or current_phase==PHASE_DAMAGE_CAL) and (player==nil or Duel.IsTurnPlayer(player))
end

--[[
	Automatically shuffle a player's hand when the effect of a card that they activated in the hand begins resolving, but only if that same card is still in the hand on resolution
	Fixes cases such as the "Enneacraft" monsters where the opponent shouldn't know if the player Special Summoned the monster whose effect was activated or not
--]]
do
	local function check_opinfo(ev,category,rc)
		local ex,tg=Duel.GetOperationInfo(ev,category)
		local possible_ex,possible_tg=Duel.GetPossibleOperationInfo(ev,category)
		return (ex and tg and tg:IsContains(rc)) or (possible_ex and possible_tg and possible_tg:IsContains(rc))
	end

	--to keep track of a player whose hand has already been shuffled earlier during the current Chain
	local player_table={}
	player_table[0]=false
	player_table[1]=false

	--shuffle the player's hand at the beginning of an effect's resolution if all the checks are passed
	local shuffle_eff=Effect.GlobalEffect()
	shuffle_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	shuffle_eff:SetCode(EVENT_CHAIN_SOLVING)
	shuffle_eff:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
					if Duel.GetChainInfo(ev,CHAININFO_TRIGGERING_LOCATION)~=LOCATION_HAND then return end
					local rc=re:GetHandler()
					local player=rc:GetControler()
					--if this player's hand was already shuffled earlier in this Chain then don't shuffle it again
					if player_table[player] then return end
					--if it's not the same card in the hand anymore then don't shuffle
					if not (rc:IsRelateToEffect(re) and rc:IsLocation(LOCATION_HAND)) then return end
					--if there's opinfo that would (even potentially) move rc then don't shuffle, e.g. the "Subterror Behemoth" monsters
					if check_opinfo(ev,CATEGORY_SPECIAL_SUMMON,rc) then return end
					if check_opinfo(ev,CATEGORY_SUMMON,rc) then return end
					if check_opinfo(ev,CATEGORY_TOGRAVE,rc) then return end
					if check_opinfo(ev,CATEGORY_DESTROY,rc) then return end
					if check_opinfo(ev,CATEGORY_REMOVE,rc) then return end
					if check_opinfo(ev,CATEGORY_TODECK,rc) then return end
					if check_opinfo(ev,CATEGORY_TOEXTRA,rc) then return end
					if check_opinfo(ev,CATEGORY_EQUIP,rc) then return end
					if check_opinfo(ev,CATEGORY_RELEASE,rc) then return end
					--otherwise, shuffle
					Duel.ShuffleHand(player)

					--if the activating card itself ends up moving then shuffle the hand after the current Chain Link finishes resolving
					--this will make it so it matches the behaviour of the core which automatically shuffles the hand if the activating card is still there at the end of the resolution
					local move_eff=Effect.CreateEffect(rc)
					move_eff:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
					move_eff:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
					move_eff:SetCode(EVENT_MOVE)
					move_eff:SetOperation(function()
								local eff=Effect.CreateEffect(rc)
								eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
								eff:SetCode(EVENT_CHAIN_SOLVED)
								eff:SetOperation(function() Duel.ShuffleHand(player) eff:Reset() end)
								eff:SetReset(RESET_CHAIN)
								Duel.RegisterEffect(eff,player)
								--
								move_eff:Reset()
							end)
					move_eff:SetReset(RESET_CHAIN)
					rc:RegisterEffect(move_eff)

					player_table[player]=true
				end)
	Duel.RegisterEffect(shuffle_eff,0)

	--reset the player tracking at the end of each Chain
	local tracking_eff=Effect.GlobalEffect()
	tracking_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	tracking_eff:SetCode(EVENT_CHAIN_END)
	tracking_eff:SetOperation(function()
					player_table[0]=false
					player_table[1]=false
				end)
	Duel.RegisterEffect(tracking_eff,0)
end

--[[
	Have all the effects that grant an additional Tribute Summon share "Card Advance" as the flag effect's ID
	If "Duel.RegisterEffect" detects such an effect is being registered then it'll automatically register said flag effect as well
--]]
function Duel.IsPlayerCanAdditionalTributeSummon(player)
	return not Duel.HasFlagEffect(player,CARD_CARD_ADVANCE)
end
Duel.RegisterEffect=(function()
	local oldfunc=Duel.RegisterEffect
	return function(effect,player,...)
		if effect:GetCode()==EFFECT_EXTRA_SUMMON_COUNT and effect:GetValue()==0x1 then
			local reset,reset_count=effect:GetReset()
			Duel.RegisterFlagEffect(player,CARD_CARD_ADVANCE,reset,0,reset_count)
		end
		oldfunc(effect,player,...)
	end
end)()

--[[
	Registers a flag effect on each monster that is Normal or Special Summoned, with the current phase being the flag effect's label
	The flag will reset if the monster stops being face-up in the Monster Zone
	Intended to be used with Rush cards like "Wicked Dragon of Darkness" [160214042] that require having been Normal/Special Summoned during a specific phase
	If the monster is Summoned again (e.g. a Gemini Monster) the previous value will be overwritten (could be improved by adding such handling but it's not needed for Rush anyways)

	Also added basic "get" and "is" functions:
		- Card.GetSummonPhase: Returns the flag effect's label, or 0 if the flag effect doesn't exist
		- Card.IsSummonPhase: Returns 'true' or 'false' depending on the passed phase
		- Card.IsSummonPhaseMain: Returns 'true' if the card was summoned during the Main Phase (1 or 2)
		- Card.IsSummonPhaseBattle: Returns 'true' if the card was summoned during the Battle Phase
--]]
do
	--Store each monster's summon phase
	local ns_eff=Effect.GlobalEffect()
	ns_eff:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	ns_eff:SetCode(EVENT_SUMMON_SUCCESS)
	ns_eff:SetOperation(function(e,tp,eg,ep,ev,re,r,rp)
				for sc in eg:Iter() do
					--"Wicked Dragon of Darkness"
					sc:RegisterFlagEffect(160214042,RESET_EVENT|RESETS_STANDARD,0,1,Duel.GetCurrentPhase())
				end
			end)
	Duel.RegisterEffect(ns_eff,0)
	local sp_eff=ns_eff:Clone()
	sp_eff:SetCode(EVENT_SPSUMMON_SUCCESS)
	Duel.RegisterEffect(sp_eff,0)
end
function Card.GetSummonPhase(c)
	--same ID as above
	return c:HasFlagEffect(160214042) and c:GetFlagEffectLabel(160214042) or 0
end
function Card.IsSummonPhase(c,phase)
	return c:GetSummonPhase()==phase
end
function Card.IsSummonPhaseMain(c)
	local summon_phase=c:GetSummonPhase()
	return summon_phase==PHASE_MAIN1 or summon_phase==PHASE_MAIN2
end
function Card.IsSummonPhaseBattle(c)
	local summon_phase=c:GetSummonPhase()
	return summon_phase>=PHASE_BATTLE_START and summon_phase<=PHASE_BATTLE
end

--[[
	Raise "EVENT_MOVE" when a card(s) is attached as Xyz Material
	Fixes "Guiding Quem, the Virtuous" [45883110] and "Despian Luluwalilith" [53971455] not triggering if a card is attached directly from the Extra Deck
--]]
Duel.Overlay=(function()
	local oldfunc=Duel.Overlay
	return function(xyz_monster,xyz_mats,send_to_grave)
		local eg=Group.CreateGroup():AddCard(xyz_mats)
		local re=nil
		local r=REASON_RULE
		local rp=PLAYER_NONE
		local core_reason_effect=Duel.GetReasonEffect()
		if Duel.IsChainSolving() or (core_reason_effect and not core_reason_effect:IsHasProperty(EFFECT_FLAG_CANNOT_DISABLE)) then
			re=Duel.GetReasonEffect()
			r=REASON_EFFECT
			rp=Duel.GetReasonPlayer()
		end
		if not send_to_grave then
			if type(xyz_mats)=="Card" then
				eg:Merge(xyz_mats:GetOverlayGroup())
			elseif type(xyz_mats)=="Group" then
				for c in xyz_mats:Iter() do
					eg:Merge(c:GetOverlayGroup())
				end
			end
		end
		local res=oldfunc(xyz_monster,xyz_mats,send_to_grave)
		for ec in eg:Iter() do
			ec:SetReasonPlayer(rp)
		end
		Duel.RaiseEvent(eg,EVENT_MOVE,re,r,rp,0,0)
		return res
	end
end)()

--Overwritten because it does not set the Reason Player properly, which is required by cards like "Raise Moon Hope Squeeze - Jackpot" (DBGV-JP023)
Duel.MoveToField=(function()
	local oldfunc=Duel.MoveToField
	return function(card,move_player,target_player,destination,position,enabled,zone)
		local rp=Duel.GetReasonEffect() and Duel.GetReasonPlayer() or PLAYER_NONE
		card:SetReasonPlayer(rp)
		local res=oldfunc(card,move_player,target_player,destination,position,enabled,zone)
		return res
	end
end)()


--[[
	Return false by default if the card to attach and the Xyz Monster to attach the card to are the same card
--]]
Card.IsCanBeXyzMaterial=(function()
	local oldfunc=Card.IsCanBeXyzMaterial
	return function(card,xyz_monster,player,reason)
		if xyz_monster and card==xyz_monster then
			return false
		end
		player=player or Duel.GetReasonPlayer()
		reason=reason or REASON_XYZ|REASON_MATERIAL
		return oldfunc(card,xyz_monster,player,reason)
	end
end)()

function Auxiliary.ReleaseNonSumCheck(c,tp,e)
	if c:IsControler(tp) then return false end
	local chk=false
	for _,eff in ipairs({c:GetCardEffect(EFFECT_EXTRA_RELEASE_NONSUM)}) do
		local val=eff:GetValue()
		if type(val)=="number" then chk=val~=0
		else chk=val(eff,e,REASON_COST,tp) end
		if chk then return true end
	end
	return chk
end
function Auxiliary.ZoneCheckFunc(c,tp,zone)
	if c:IsLocation(LOCATION_EXTRA) then
		return function(sg) return Duel.GetLocationCountFromEx(tp,tp,sg,c) end
	end
	return function(sg) return Duel.GetMZoneCount(tp,sg,zone) end
end

function Auxiliary.CheckZonesReleaseSummonCheck(must,oneof,checkfunc)
	return function(sg,e,tp,mg)
		local count=#(oneof&sg)
		return checkfunc(sg+must)>0 and count<2,count>=2
	end
end

function Duel.CheckReleaseGroupSummon(c,tp,e,fil,minc,maxc,last,...)
	local zone=0xff
	local params={...}
	local ex=last
	if type(last)=="number" then
		zone=last
		ex=params[1]
		table.remove(params,1)
	end
	local checkfunc=aux.ZoneCheckFunc(c,tp,zone)
	local rg,rgex=Duel.GetReleaseGroup(tp,false):Match(aux.TRUE,ex):Split(fil,nil,table.unpack(params))
	if #rg<minc or rgex:IsExists(Card.IsHasEffect,nil,EFFECT_EXTRA_RELEASE) then return false end
	local ft=Duel.GetLocationCount(tp,LOCATION_MZONE)
	local must,nonmust=rg:Split(Card.IsHasEffect,nil,EFFECT_EXTRA_RELEASE)
	local mustc=#must
	if mustc>maxc then return false end
	if (mustc-minc>=0) and checkfunc(must)>0 then return true end
	local extraoneof,nonmust=nonmust:Split(aux.ReleaseNonSumCheck,nil,tp,e)
	local count=mustc+#nonmust+(#extraoneof>0 and 1 or 0)
	return count>=minc and aux.SelectUnselectGroup(nonmust,e,tp,minc-mustc,maxc-mustc,aux.CheckZonesReleaseSummonCheck(must,extraoneof,checkfunc),0)
end
function Auxiliary.CheckZonesReleaseSummonCheckSelection(must,oneof,checkfunc)
	return function(sg,e,tp,mg)
		local count=#(oneof&sg)
		return sg:Includes(must) and checkfunc(sg)>0 and count<2,count>=2
	end
end
function Duel.SelectReleaseGroupSummon(c,tp,e,fil,minc,maxc,last,...)
	local cancelable=false
	local zone=0xff
	local ex=last
	local params={...}
	if type(last)=="boolean" then
		cancelable=last
		zone=params[1]
		table.remove(params,1)
		ex=params[1]
		table.remove(params,1)
	end
	local checkfunc=aux.ZoneCheckFunc(c,tp,zone)
	local rg,rgex=Duel.GetReleaseGroup(tp,false):Match(aux.TRUE,ex):Split(fil,nil,...)
	if #rg<minc or rgex:IsExists(Card.IsHasEffect,nil,EFFECT_EXTRA_RELEASE) then return nil end
	local ft=Duel.GetLocationCount(tp,LOCATION_MZONE)
	local must,nonmust=rg:Split(Card.IsHasEffect,nil,EFFECT_EXTRA_RELEASE)
	local mustc=#must
	if mustc>maxc then return nil end
	if (mustc-maxc>=0) and checkfunc(must)>0 then return must:Select(tp,mustc,mustc,true) end
	local extraoneof,nonmust=nonmust:Split(aux.ReleaseNonSumCheck,nil,tp,e)
	local count=mustc+#nonmust+(#extraoneof>0 and 1 or 0)
	local res=count>=minc and aux.SelectUnselectGroup(rg,e,tp,minc,maxc,aux.CheckZonesReleaseSummonCheckSelection(must,extraoneof,checkfunc),1,tp,500,function(sg,e,tp,g) return sg:Includes(must) and Duel.GetMZoneCount(tp,sg,zone)>0 end,nil,cancelable)
	return #res>0 and res or nil
end


--Lair of Darkness
function Auxiliary.ReleaseCheckSingleUse(sg,tp,exg)
	local ct=#sg-#(sg-exg)
	return ct<=1,ct>1
end
function Auxiliary.ReleaseCheckMMZ(sg,tp)
	return Duel.GetMZoneCount(tp,sg)>0
end
function Auxiliary.ReleaseCheckTarget(sg,tp,exg,dg)
	return dg:IsExists(aux.TRUE,1,sg)
end
function Auxiliary.RelCheckRecursive(c,tp,sg,mg,exg,mustg,ct,minc,maxc,specialchk)
	sg:AddCard(c)
	ct=ct+1
	local res,stop=Auxiliary.RelCheckGoal(tp,sg,exg,mustg,ct,minc,maxc,specialchk)
	if not res and not stop then
		res=(ct<maxc and mg:IsExists(Auxiliary.RelCheckRecursive,1,sg,tp,sg,mg,exg,mustg,ct,minc,maxc,specialchk))
	end
	sg:RemoveCard(c)
	return res
end
function Auxiliary.RelCheckGoal(tp,sg,exg,mustg,ct,minc,maxc,specialchk)
	if ct<minc or ct>maxc then return false,ct>maxc end
	local res,stop=specialchk(sg)
	return (res and sg:Includes(mustg)),stop
end
function Auxiliary.ReleaseCostFilter(c,tp)
	local eff=c:IsHasEffect(EFFECT_EXTRA_RELEASE_NONSUM)
	return not (c:IsControler(1-tp) and eff and eff:CheckCountLimit(tp)) and not c:IsHasEffect(EFFECT_EXTRA_RELEASE)
end
function Auxiliary.MakeSpecialCheck(check,tp,exg,...)
	local params={...}
	if not check then return
		function(sg)
			return Auxiliary.ReleaseCheckSingleUse(sg,tp,exg)
		end
	end
	return function(sg)
		local res,stop=check(sg,tp,exg,table.unpack(params))
		local res2,stop2=Auxiliary.ReleaseCheckSingleUse(sg,tp,exg)
		return res and res2,stop or stop2
	end
end
function Duel.CheckReleaseGroupCost(tp,f,minc,maxc,use_hand,check,ex,...)
	local params={...}
	if type(maxc)~="number" then
		table.insert(params,1,ex)
		maxc,use_hand,check,ex=minc,maxc,use_hand,check
	end
	if not ex then ex=Group.CreateGroup() end
	local mg=Duel.GetReleaseGroup(tp,use_hand):Match(f or aux.TRUE,ex,table.unpack(params))
	local g,exg=mg:Split(Auxiliary.ReleaseCostFilter,nil,tp)
	local specialchk=Auxiliary.MakeSpecialCheck(check,tp,exg,table.unpack(params))
	local mustg=g:Match(function(c,tp)return c:IsHasEffect(EFFECT_EXTRA_RELEASE) and c:IsControler(1-tp)end,nil,tp)
	local sg=Group.CreateGroup()
	return mg:Includes(mustg) and mg:IsExists(Auxiliary.RelCheckRecursive,1,nil,tp,sg,mg,exg,mustg,0,minc,maxc,specialchk)
end
function Duel.SelectReleaseGroupCost(tp,f,minc,maxc,use_hand,check,ex,...)
	if not ex then ex=Group.CreateGroup() end
	local mg=Duel.GetReleaseGroup(tp,use_hand):Match(f or aux.TRUE,ex,...)
	local g,exg=mg:Split(Auxiliary.ReleaseCostFilter,nil,tp)
	local specialchk=Auxiliary.MakeSpecialCheck(check,tp,exg,...)
	local mustg=g:Match(function(c,tp)return c:IsHasEffect(EFFECT_EXTRA_RELEASE) and c:IsControler(1-tp)end,nil,tp)
	local sg=Group.CreateGroup()
	local cancel=false
	sg:Merge(mustg)
	while #sg<maxc do
		local cg=mg:Filter(Auxiliary.RelCheckRecursive,sg,tp,sg,mg,exg,mustg,#sg,minc,maxc,specialchk)
		if #cg==0 then break end
		cancel=Auxiliary.RelCheckGoal(tp,sg,exg,mustg,#sg,minc,maxc,specialchk)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RELEASE)
		local tc=Group.SelectUnselect(cg,sg,tp,cancel,cancel,1,1)
		if not tc then break end
		if #mustg==0 or not mustg:IsContains(tc) then
			if not sg:IsContains(tc) then
				sg=sg+tc
			else
				sg=sg-tc
			end
		end
	end
	if #sg==0 then return sg end
	if  #(sg&exg)>0 then
		local eff=(sg&exg):GetFirst():IsHasEffect(EFFECT_EXTRA_RELEASE_NONSUM)
		if eff then
			eff:UseCountLimit(tp,1)
			Duel.Hint(HINT_CARD,0,eff:GetHandler():GetCode())
		end
	end
	return sg
end

do
	local oldf=Duel.SwapSequence
	function Duel.SwapSequence(c1,c2)
		local seq1=c1:GetSequence()
		local seq2=c2:GetSequence()
		oldf(c1,c2)
		return c1:IsOnField() and c2:IsOnField() and c1:IsSequence(seq2) and c2:IsSequence(seq1)
	end
end
`,nn=`if not aux.XyzProcedure then
	aux.XyzProcedure = {}
	Xyz = aux.XyzProcedure
end
if not Xyz then
	Xyz = aux.XyzProcedure
end
local infToken={}
Xyz.InfiniteMats=infToken
Xyz.ProcCancellable=false
function Xyz.EffectXyzMaterialChk(c,xyz,tp)
	local eff_xyzmat={c:GetCardEffect(EFFECT_XYZ_MATERIAL)}
	for _,eff in ipairs(eff_xyzmat) do
		local val=eff:GetValue()
		if val==0 or val(eff,c,xyz,tp) then return true end
	end
	return false
end
function Xyz.AlterFilter(c,alterf,xyzc,e,tp,op)
	if not alterf(c,tp,xyzc) or not c:IsCanBeXyzMaterial(xyzc,tp)
		or (c:IsControler(1-tp) and not Xyz.EffectXyzMaterialChk(c,xyzc,tp))
		or (op and not op(e,tp,0,c)) then return false end
	if xyzc:IsLocation(LOCATION_EXTRA) then
		return Duel.GetLocationCountFromEx(tp,tp,c,xyzc)>0
	else
		return Duel.GetMZoneCount(tp,c,tp)>0
	end
end
--Xyz monster, lv k*n
function Xyz.AddProcedure(c,f,lv,ct,alterf,desc,maxct,op,mustbemat,exchk)
	--exchk for special xyz, checking other materials
	--mustbemat for Startime Magician
	if not maxct then maxct=ct end
	if maxct==99 then
		maxct=Xyz.InfiniteMats
		Debug.PrintStacktrace()
		Debug.Message("Using 99 to represent any number of Xyz materials is deprecated, use the value Xyz.InfiniteMats instead")
	end
	if c.xyz_filter==nil then
		local mt=c:GetMetatable()
		mt.xyz_filter=function(mc,ignoretoken,xyz,tp) return mc and (not f or f(mc,xyz,SUMMON_TYPE_XYZ|MATERIAL_XYZ,tp)) and (not lv or mc:IsXyzLevel(c,lv)) and (not mc:IsType(TYPE_TOKEN) or ignoretoken) end
		mt.xyz_parameters={mt.xyz_filter,lv,ct,alterf,desc,maxct,op,mustbemat,exchk}
		mt.minxyzct=ct
		mt.maxxyzct=maxct
	end

	local chk1=Effect.CreateEffect(c)
	chk1:SetType(EFFECT_TYPE_SINGLE)
	chk1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_IGNORE_IMMUNE+EFFECT_FLAG_SET_AVAILABLE)
	chk1:SetCode(946)
	chk1:SetCondition(Xyz.Condition(f,lv,ct,maxct,mustbemat,exchk))
	chk1:SetTarget(Xyz.Target(f,lv,ct,maxct,mustbemat,exchk))
	chk1:SetOperation(Xyz.Operation(f,lv,ct,maxct,mustbemat,exchk))
	c:RegisterEffect(chk1)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetDescription(1173)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e1:SetRange(LOCATION_EXTRA)
	e1:SetCondition(Xyz.Condition(f,lv,ct,maxct,mustbemat,exchk))
	e1:SetTarget(Xyz.Target(f,lv,ct,maxct,mustbemat,exchk))
	e1:SetOperation(Xyz.Operation(f,lv,ct,maxct,mustbemat,exchk))
	e1:SetValue(SUMMON_TYPE_XYZ)
	e1:SetLabelObject(chk1)
	c:RegisterEffect(e1)
	if alterf then
		local chk2=chk1:Clone()
		chk2:SetDescription(desc)
		chk2:SetCondition(Xyz.Condition2(alterf,op))
		chk2:SetTarget(Xyz.Target2(alterf,op))
		chk2:SetOperation(Xyz.Operation2(alterf,op))
		c:RegisterEffect(chk2)
		local e2=e1:Clone()
		e2:SetDescription(desc)
		e2:SetCondition(Xyz.Condition2(alterf,op))
		e2:SetTarget(Xyz.Target2(alterf,op))
		e2:SetOperation(Xyz.Operation2(alterf,op))
		c:RegisterEffect(e2)
	end
end
--Xyz Summon(normal)
function Xyz.MatFilter2(c,f,lv,xyz,tp)
	if f and not f(c,xyz,SUMMON_TYPE_XYZ|MATERIAL_XYZ,tp) then return false end
	if lv and not c:IsXyzLevel(xyz,lv) then return false end
	return c:IsCanBeXyzMaterial(xyz,tp)
end
function Xyz.GetMaterials(tp,xyz)
	return Duel.GetMatchingGroup(function(c)
		if c:IsLocation(LOCATION_GRAVE) and not c:IsHasEffect(EFFECT_XYZ_MAT_FROM_GRAVE) then return false end
		if c:IsLocation(LOCATION_MZONE) and c:IsFacedown() then return false end
		return (c:IsControler(tp) or Xyz.EffectXyzMaterialChk(c,xyz,tp))
	end,tp,LOCATION_MZONE|LOCATION_GRAVE,LOCATION_MZONE,nil)
end
function Xyz.MatFilter(c,f,lv,xyz,tp)
	return (c:IsControler(tp) or Xyz.EffectXyzMaterialChk(c,xyz,tp)) and Xyz.MatFilter2(c,f,lv,xyz,tp)
end
function Xyz.SubMatFilter(c,lv,xyz,tp)
	if not lv then return false end
	local te=c:GetCardEffect(EFFECT_SPELL_XYZ_MAT)
	if not te then return false end
	local f=te:GetValue()
	if type(f)=='function' then
		if f(te)~=lv then return false end
	else
		if f~=lv then return false end
	end
	return true
end
function Xyz.CheckValidMultiXyzMaterial(effs,xyz,matg)
	for i,te in ipairs(effs) do
		local tgf=te:GetOperation()
		if not tgf or tgf(te,xyz,matg) then return true end
	end
	return false
end
function Xyz.MatNumChk(matct,ct,comp)
	if (comp&0x1)==0x1 and matct>ct then return true end
	if (comp&0x2)==0x2 and matct==ct then return true end
	if (comp&0x4)==0x4 and matct<ct then return true end
	return false
end
function Xyz.MatNumChkF(tg)
	for chkc in tg:Iter() do
		for _,te in ipairs({chkc:GetCardEffect(EFFECT_STAR_SERAPH_SOVEREIGNTY)}) do
			local rct=te:GetValue()&0xffff
			local comp=(te:GetValue()>>16)&0xffff
			if not Xyz.MatNumChk(tg:FilterCount(Card.IsMonster,nil),rct,comp) then return false end
		end
	end
	return true
end
function Xyz.MatNumChkF2(tg,lv,xyz)
	for chkc in tg:Iter() do
		local rev={}
		for _,te in ipairs({chkc:GetCardEffect(EFFECT_SATELLARKNIGHT_CAPELLA)}) do
			local rct=te:GetValue()&0xffff
			local comp=(te:GetValue()>>16)&0xffff
			if not Xyz.MatNumChk(tg:FilterCount(Card.IsMonster,nil),rct,comp) then
				local con=te:GetLabelObject():GetCondition()
				if not con then con=aux.TRUE end
				if not rev[te] then
					table.insert(rev,te)
					rev[te]=con
					te:GetLabelObject():SetCondition(aux.FALSE)
				end
			end
		end
		if #rev>0 then
			local islv=chkc:IsXyzLevel(xyz,lv)
			for _,te in ipairs(rev) do
				local con=rev[te]
				te:GetLabelObject():SetCondition(con)
			end
			if not islv then return false end
		end
	end
	return true
end
function Xyz.CheckMaterialSet(matg,xyz,tp,exchk,mustg,lv)
	if not matg:Includes(mustg) then return false end
	if not Xyz.MatNumChkF(matg) then
		return false
	end
	if lv and not Xyz.MatNumChkF2(matg,lv,xyz) then
		return false
	end
	if exchk and #matg>0 and not exchk(matg,tp,xyz) then
		return false
	end
	if xyz:IsLocation(LOCATION_EXTRA) then
		return Duel.GetLocationCountFromEx(tp,tp,matg,xyz)>0
	end
	return Duel.GetMZoneCount(tp,matg,tp)>0
end
function Xyz.RecursionChk(c,mg,xyz,tp,min,max,minc,maxc,sg,matg,ct,matct,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse)
	local addToMatg=true
	if eqmg and eqmg:IsContains(c) then
		if not sg:IsContains(c:GetEquipTarget()) then return false end
		addToMatg=false
	end
	local xct=ct
	local rg=Group.CreateGroup()
	if not c:IsHasEffect(EFFECT_ORICHALCUM_CHAIN) then
		xct=xct+1
	else
		addToMatg=true
	end
	local xmatct=matct+1
	if (max and xct>max) or (maxc~=infToken and xmatct>maxc) then mg:Merge(rg) return false end
	for i,f in ipairs({c:GetCardEffect(EFFECT_XYZ_MAT_RESTRICTION)}) do
		if matg:IsExists(Auxiliary.HarmonizingMagFilter,1,c,f,f:GetValue()) then
			mg:Merge(rg)
			return false
		end
		local sg2=mg:Filter(Auxiliary.HarmonizingMagFilter,nil,f,f:GetValue())
		rg:Merge(sg2)
		mg:Sub(sg2)
	end
	for tc in sg:Iter() do
		for i,f in ipairs({tc:GetCardEffect(EFFECT_XYZ_MAT_RESTRICTION)}) do
			if Auxiliary.HarmonizingMagFilter(c,f,f:GetValue()) then
				mg:Merge(rg)
				return false
			end
		end
	end
	if addToMatg then
		matg:AddCard(c)
	end
	sg:AddCard(c)
	local eqg=nil
	local res=(function()
		if (xct>=min and xmatct>=minc) and Xyz.CheckMaterialSet(matg,xyz,tp,exchk,mustg,lv) then return true end
		if equips_inverse then
			eqg=equips_inverse[c]
			if eqg then
				mg:Merge(eqg)
			end
		end
		if mg:IsExists(Xyz.RecursionChk,1,sg,mg,xyz,tp,min,max,minc,maxc,sg,matg,xct,xmatct,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse) then return true end
		if not mustbemat then
			local retchknum={}
			for i,te in ipairs({c:IsHasEffect(EFFECT_DOUBLE_XYZ_MATERIAL,tp)}) do
				local tgf=te:GetOperation()
				local val=te:GetValue()
				if val>0 and not retchknum[val] and (not maxc or maxc==infToken or xmatct+val<=maxc) and (not tgf or tgf(te,xyz,matg)) then
					retchknum[val]=true
					te:UseCountLimit(tp)
					local chk=(xct+val>=min and xmatct+val>=minc and Xyz.CheckMaterialSet(matg,xyz,tp,exchk,mustg,lv))
								or mg:IsExists(Xyz.RecursionChk,1,sg,mg,xyz,tp,min,max,minc,maxc,sg,matg,xct,xmatct+val,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse)
					te:RestoreCountLimit(tp)
					if chk then return true end
				end
			end
		end
		return false
	end)()
	if addToMatg then
		matg:RemoveCard(c)
	end
	sg:RemoveCard(c)
	if eqg then
		mg:Sub(eqg)
	end
	mg:Merge(rg)
	return res
end
function Auxiliary.HarmonizingMagFilterXyz(c,e,f)
	return not f or f(e,c) or c:IsHasEffect(EFFECT_ORICHALCUM_CHAIN) or c:IsHasEffect(EFFECT_EQUIP_SPELL_XYZ_MAT)
end
function Xyz.Condition(f,lv,minc,maxc,mustbemat,exchk)
	--og: use specific material
	return function(e,c,must,og,min,max)
				if c==nil then return true end
				if (maxc~=infToken and min and min>maxc) then return false end
				if c:IsType(TYPE_PENDULUM) and c:IsFaceup() then return false end
				local tp=c:GetControler()
				local mg
				local g
				local eqmg
				local equips_inverse
				if og then
					g=og
					mg=og:Filter(Xyz.MatFilter,nil,f,lv,c,tp)
				else
					g=Xyz.GetMaterials(tp,c)
					mg=g:Filter(Xyz.MatFilter2,nil,f,lv,c,tp)
					if not mustbemat then
						for tc in aux.Next(mg) do
							local eq=tc:GetEquipGroup():Filter(Card.IsHasEffect,nil,EFFECT_EQUIP_SPELL_XYZ_MAT)
							if #eq~=0 then
								if not equips_inverse then
									eqmg=Group.CreateGroup()
									equips_inverse={}
								end
								equips_inverse[tc]=eq
								eqmg:Merge(eq)
							end
						end
						if eqmg then
							mg:Merge(eqmg)
						end
						if not f then
							mg:Merge(Duel.GetMatchingGroup(Xyz.SubMatFilter,tp,LOCATION_ONFIELD+LOCATION_GRAVE,0,nil,lv,c,tp))
						end
					end
				end
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_XYZ)
				if must then mustg:Merge(must) end
				if not mg:Includes(mustg) then return false end
				if not mustbemat then
					mg:Merge(Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_ONFIELD+LOCATION_GRAVE+LOCATION_REMOVED,0,nil,EFFECT_ORICHALCUM_CHAIN))
				end
				min=min or 0
				return mg:IsExists(Xyz.RecursionChk,1,nil,mg,c,tp,min,max,minc,maxc,Group.CreateGroup(),Group.CreateGroup(),0,0,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse)
			end
end
function Xyz.Target(f,lv,minc,maxc,mustbemat,exchk)
	return function(e,tp,eg,ep,ev,re,r,rp,chk,c,must,og,min,max)
				local cancel=not og and Duel.IsSummonCancelable()
				local g
				local mg
				local eqmg
				local equips_inverse
				if og then
					g=og
					mg=og:Filter(Xyz.MatFilter,nil,f,lv,c,tp)
				else
					g=Xyz.GetMaterials(tp,c)
					mg=g:Filter(Xyz.MatFilter2,nil,f,lv,c,tp)
					if not mustbemat then
						for tc in aux.Next(mg) do
							local eq=tc:GetEquipGroup():Filter(Card.IsHasEffect,nil,EFFECT_EQUIP_SPELL_XYZ_MAT)
							if #eq~=0 then
								if not equips_inverse then
									eqmg=Group.CreateGroup()
									equips_inverse={}
								end
								equips_inverse[tc]=eq
								eqmg:Merge(eq)
							end
						end
						if eqmg then
							mg:Merge(eqmg)
						end
						if not f then
							mg:Merge(Duel.GetMatchingGroup(Xyz.SubMatFilter,tp,LOCATION_ONFIELD+LOCATION_GRAVE,0,nil,lv,c,tp))
						end
					end
				end
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,g,tp,c,mg,REASON_XYZ)
				if must then mustg:Merge(must) end
				local orichalcumGroup
				if not mustbemat then
					orichalcumGroup=Duel.GetMatchingGroup(Card.IsHasEffect,tp,LOCATION_HAND+LOCATION_ONFIELD+LOCATION_GRAVE+LOCATION_REMOVED,0,nil,EFFECT_ORICHALCUM_CHAIN)
					mg:Merge(orichalcumGroup)
				end
				if (not orichalcumGroup or #orichalcumGroup==0) and (must and #must==min and #must==max) then
					e:SetLabelObject(mustg:Clone():KeepAlive())
					return true
				end
				do
					local extra_mats=0
					min=min or 0
					local matg=Group.CreateGroup()
					local sg=Group.CreateGroup()
					local multiXyzSelectedCards={}
					local finishable=false
					while true do
						local ct=#matg
						local matct=ct+extra_mats
						if not ((not max or #matg<max) and (maxc==infToken or matct<maxc)) then break end
						local selg=mg:Filter(Xyz.RecursionChk,sg,mg,c,tp,min,max,minc,maxc,sg,matg,ct,matct,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse)
						if #selg==0 then break end
						Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_XMATERIAL)
						local cancelable=not og and Duel.IsSummonCancelable() and #sg==0
						local sc=Group.SelectUnselect(selg,sg,tp,finishable,cancelable)
						if not sc then
							if not finishable then return false end
							break
						end
						if not sg:IsContains(sc) then
							sg:AddCard(sc)
							if equips_inverse and equips_inverse[sc] then
								mg:Merge(equips_inverse[sc])
							end
							local multiXyz={sc:IsHasEffect(EFFECT_DOUBLE_XYZ_MATERIAL,tp)}
							if #multiXyz>0 and Xyz.CheckValidMultiXyzMaterial(multiXyz,c,matg) and ct<minc then
								matg:AddCard(sc)
								local multi={}
								if mg:IsExists(Xyz.RecursionChk,1,sg,mg,c,tp,min,max,minc,maxc,sg,matg,ct+1,matct+1,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse) then
									multi[1]={}
								end
								for i=1,#multiXyz do
									local te=multiXyz[i]
									local tgf=te:GetOperation()
									local val=te:GetValue()
									if val>0 and (not tgf or tgf(te,c,matg)) then
										local newCount=matct+1+val
										te:UseCountLimit(tp)
										local chk=(minc<=newCount and (maxc==infToken or newCount<=maxc) and sg:Includes(mustg))
													or mg:IsExists(Xyz.RecursionChk,1,sg,mg,c,tp,min,max,minc,maxc,sg,matg,ct+1,newCount,mustbemat,exchk,f,mustg,lv,eqmg,equips_inverse)
										if chk then
											if not multi[1+val] then
												multi[1+val]={}
											end
											table.insert(multi[1+val],te)
										end
										te:RestoreCountLimit(tp)
									end
								end
								local availableNumbers={}
								for k in pairs(multi) do
									table.insert(availableNumbers,k)
								end
								if #availableNumbers>0 then
									local chosen=availableNumbers[1]
									if #availableNumbers~=1 then
										table.sort(availableNumbers)
										Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_XMATERIAL)
										chosen=Duel.AnnounceNumber(tp,availableNumbers)
									end
									if chosen>1 then
										local eff=multi[chosen][1]
										extra_mats=extra_mats+chosen-1
										eff:UseCountLimit(tp)
										multiXyzSelectedCards[sc]={eff,chosen}
									end
								end
							elseif sc:IsHasEffect(EFFECT_ORICHALCUM_CHAIN) then
								extra_mats=extra_mats+1
							else
								matg:AddCard(sc)
							end
						else
							if equips_inverse and equips_inverse[sc] then
								local equips=equips_inverse[sc]
								if sg:Includes(equips) then
									goto continue
								end
								mg:Sub(equips)
							end
							sg:RemoveCard(sc)
							if sc:IsHasEffect(EFFECT_ORICHALCUM_CHAIN) then
								extra_mats=extra_mats-1
							else
								matg:RemoveCard(sc)
								local multiXyzSelection=multiXyzSelectedCards[sc]
								if multiXyzSelection then
									multiXyzSelectedCards[sc]=nil
									local eff,num=table.unpack(multiXyzSelection)
									eff:RestoreCountLimit(tp)
									extra_mats=extra_mats-(num-1)
								end
							end
						end
						finishable=#matg+extra_mats>=minc and Xyz.CheckMaterialSet(matg,c,tp,exchk,mustg,lv)
						::continue::
					end
					sg:KeepAlive()
					e:SetLabelObject(sg)
					return true
				end
				return false
			end
end
function Xyz.Operation(f,lv,minc,maxc,mustbemat,exchk)
	return  function(e,tp,eg,ep,ev,re,r,rp,c,must,og,min,max)
				local g=e:GetLabelObject()
				if not g then return end
				local remg=g:Filter(Card.IsHasEffect,nil,EFFECT_ORICHALCUM_CHAIN)
				remg:ForEach(function(c) c:RegisterFlagEffect(511002115,RESET_EVENT+RESETS_STANDARD,0,0) end)
				g:Remove(Card.IsHasEffect,nil,EFFECT_ORICHALCUM_CHAIN):Remove(Card.IsHasEffect,nil,511002115)
				c:SetMaterial(g)
				Duel.Overlay(c,g,true)
				g:DeleteGroup()
			end
end
--Xyz summon(alterf)
function Xyz.Condition2(alterf,op)
	return  function(e,c,must,og,min,max)
				if c==nil then return true end
				if c:IsType(TYPE_PENDULUM) and c:IsFaceup() then return false end
				local tp=c:GetControler()
				local mg=nil
				if og then
					mg=og
				else
					mg=Duel.GetFieldGroup(tp,LOCATION_MZONE,LOCATION_MZONE)
				end
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,og,tp,c,mg,REASON_XYZ)
				if must then mustg:Merge(must) end
				if #mustg>1 or (min and min>1) or not mg:Includes(mustg) then return false end
				local mustc=mustg:GetFirst()
				if mustc then
					return Xyz.AlterFilter(mustc,alterf,c,e,tp,op)
				else
					return mg:IsExists(Xyz.AlterFilter,1,nil,alterf,c,e,tp,op)
				end
			end
end
function Xyz.Target2(alterf,op)
	return  function(e,tp,eg,ep,ev,re,r,rp,chk,c,must,og,min,max)
				local cancelable=not og and Duel.IsSummonCancelable()
				Xyz.ProcCancellable=cancelable
				local mg=nil
				if og then
					mg=og
				else
					mg=Duel.GetFieldGroup(tp,LOCATION_MZONE,LOCATION_MZONE)
				end
				local mustg=Auxiliary.GetMustBeMaterialGroup(tp,og,tp,c,mg,REASON_XYZ)
				if must then mustg:Merge(must) end
				local oc
				if must and #must==min and #must==max then
					oc=mustg:GetFirst()
				elseif #mustg>0 then
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_XMATERIAL)
					local ocg=mustg:Select(tp,1,1,cancelable,nil)
					if ocg then
						oc=ocg:GetFirst()
					end
				else
					Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_XMATERIAL)
					local ocg=mg:FilterSelect(tp,Xyz.AlterFilter,1,1,cancelable,nil,alterf,c,e,tp,op)
					if ocg then
						oc=ocg:GetFirst()
					end
				end
				if not oc or (op and not op(e,tp,1,oc)) then return false end
				e:SetLabelObject(oc)
				return true
			end
end
function Xyz.Operation2(alterf,op)
	return  function(e,tp,eg,ep,ev,re,r,rp,c,must,og,min,max)
				local oc=e:GetLabelObject()
				c:SetMaterial(oc)
				Duel.Overlay(c,oc)
			end
end
`,rn=`Auxiliary={}
aux=Auxiliary

function GetID()
	return self_table,self_code
end

function Auxiliary.NULL()
end

function Auxiliary.TRUE()
	return true
end

function Auxiliary.FALSE()
	return false
end

function Auxiliary.AND(...)
	local funs={...}
	return	function(...)
				for _,f in ipairs(funs) do
					if not f(...) then return false end
				end
				return true
			end
end

function Auxiliary.OR(...)
	local funs={...}
	return	function(...)
				for _,f in ipairs(funs) do
					if f(...) then return true end
				end
				return false
			end
end

function Auxiliary.tableAND(...)
	local funs={...}
	return	function(...)
				local ret={}
				for _,f in ipairs(funs) do
					local res={f(...)}
					for _,val in pairs(res) do
						ret[_]=val and (ret[_]==nil or ret[_])
					end
				end
				return ret
			end
end

function Auxiliary.tableOR(...)
	local funs={...}
	return	function(...)
				local ret={}
				for _,f in ipairs(funs) do
					local res={f(...)}
					for _,val in pairs(res) do
						ret[_]=val or not (ret[_]==nil or not ret[_])
					end
				end
				return ret
			end
end

function Auxiliary.NOT(f)
	return	function(...)
				return not f(...)
			end
end

function Auxiliary.TargetEqualFunction(f,value,...)
	local params={...}
	return	function(effect,target)
				return f(target,table.unpack(params))==value
			end
end

function Auxiliary.TargetBoolFunction(f,...)
	local params={...}
	return	function(effect,target)
				return f(target,table.unpack(params))
			end
end

function Auxiliary.FilterEqualFunction(f,value,...)
	local params={...}
	return	function(target)
				return f(target,table.unpack(params))==value
			end
end

function Auxiliary.FilterBoolFunctionEx(f,value)
	return	function(target,scard,sumtype,tp)
				return f(target,value,scard,sumtype,tp)
			end
end

function Auxiliary.FilterBoolFunctionEx2(f,...)
	local params={...}
	return	function(target,scard,sumtype,tp)
				return f(target,scard,sumtype,tp,table.unpack(params))
			end
end

function Auxiliary.FilterBoolFunction(f,...)
	local params={...}
	return	function(target)
				return f(target,table.unpack(params))
			end
end

--Multi purpose token
if not c946 then
	c946 = {}
	setmetatable(c946, Card)
	c946.__tostring=Debug.CardToStringWrapper
	rawset(c946,"__index",c946)
	c946.initial_effect=function()end
end

Card.IsCompositeType = Card.IsExactType

function Card.IsExactType(c,typ,...)
	return c:GetType(...)==typ
end

Card.IsMonster   = aux.FilterBoolFunction(Card.IsType,TYPE_MONSTER)
Card.IsSpell     = aux.FilterBoolFunction(Card.IsType,TYPE_SPELL)
Card.IsTrap      = aux.FilterBoolFunction(Card.IsType,TYPE_TRAP)
Card.IsSpellTrap = aux.FilterBoolFunction(Card.IsType,TYPE_SPELL|TYPE_TRAP)

local function make_composite_type_check(type)
	return aux.FilterBoolFunction(Card.IsCompositeType,type)
end

Card.IsQuickPlaySpell  = make_composite_type_check(TYPE_SPELL|TYPE_QUICKPLAY)
Card.IsContinuousSpell = make_composite_type_check(TYPE_SPELL|TYPE_CONTINUOUS)
Card.IsEquipSpell      = make_composite_type_check(TYPE_SPELL|TYPE_EQUIP)
Card.IsFieldSpell      = make_composite_type_check(TYPE_SPELL|TYPE_FIELD)
Card.IsRitualSpell     = make_composite_type_check(TYPE_SPELL|TYPE_RITUAL)
Card.IsLinkSpell       = make_composite_type_check(TYPE_SPELL|TYPE_LINK)

Card.IsContinuousTrap  = make_composite_type_check(TYPE_TRAP|TYPE_CONTINUOUS)
Card.IsCounterTrap     = make_composite_type_check(TYPE_TRAP|TYPE_COUNTER)

Card.IsFusionMonster   = make_composite_type_check(TYPE_MONSTER|TYPE_FUSION)
Card.IsRitualMonster   = make_composite_type_check(TYPE_MONSTER|TYPE_RITUAL)
Card.IsSynchroMonster  = make_composite_type_check(TYPE_MONSTER|TYPE_SYNCHRO)
Card.IsXyzMonster      = make_composite_type_check(TYPE_MONSTER|TYPE_XYZ)
Card.IsPendulumMonster = make_composite_type_check(TYPE_MONSTER|TYPE_PENDULUM)
Card.IsLinkMonster     = make_composite_type_check(TYPE_MONSTER|TYPE_LINK)

function Card.IsNormalSpell(c)
	return c:GetType()==TYPE_SPELL
end

function Card.IsNormalTrap(c)
	return c:GetType()==TYPE_TRAP
end

function Card.IsNormalSpellTrap(c)
	return c:IsNormalSpell() or c:IsNormalTrap()
end

function Card.IsContinuousSpellTrap(c)
	return c:IsContinuousSpell() or c:IsContinuousTrap()
end

Card.IsEquipCard=aux.FilterBoolFunction(Card.IsType,TYPE_EQUIP)

Card.IsMonsterCard=aux.FilterBoolFunction(Card.IsOriginalType,TYPE_MONSTER)
Card.IsSpellCard=aux.FilterBoolFunction(Card.IsOriginalType,TYPE_SPELL)
Card.IsTrapCard=aux.FilterBoolFunction(Card.IsOriginalType,TYPE_TRAP)
Card.IsSpellTrapCard=aux.FilterBoolFunction(Card.IsOriginalType,TYPE_SPELL|TYPE_TRAP)

function Card.IsTrapMonster(c)
	return c:IsTrapCard() and (c:GetOriginalLevel()>0 or c:GetOriginalAttribute()>0 or c:GetOriginalRace()>0)
end

function Card.IsEquipTrap(c)
	if not c:IsTrap() then return false end
	if c.self_equip_trap then return true end
	local activate_eff=c:GetActivateEffect()
	return activate_eff and activate_eff:HasRemainFieldCost()
end

function Card.GetMainCardType(c)
	return c:GetType()&(TYPE_MONSTER|TYPE_SPELL|TYPE_TRAP)
end

function Card.IsEffectMonster(c)
	return c:IsMonster() and c:IsType(TYPE_EFFECT)
end

function Card.IsNonEffectMonster(c)
	return c:IsMonster() and not c:IsType(TYPE_EFFECT)
end

function Card.IsBaseAttack(c,atk)
	return c:GetBaseAttack()==atk
end
function Card.IsTextAttack(c,atk)
	return c:GetTextAttack()==atk
end
function Card.IsPreviousAttackOnField(c,atk)
	return c:GetPreviousAttackOnField()==atk
end

function Card.IsBaseDefense(c,def)
	return c:HasDefense() and c:GetBaseDefense()==def
end
function Card.IsTextDefense(c,def)
	return c:HasDefense() and c:GetTextDefense()==def
end
function Card.IsPreviousDefenseOnField(c,def)
	return c:HasDefense() and c:GetPreviousDefenseOnField()==def
end

--Returns true if the Level of "c" is between the 2 provided Levels (inclusive)
function Card.IsLevelBetween(c,first_lv,second_lv)
	if first_lv>second_lv then first_lv,second_lv=second_lv,first_lv end
	return c:IsLevelAbove(first_lv) and c:IsLevelBelow(second_lv)
end

function Card.IsOriginalLevel(c,lvl)
	return c:HasLevel() and c:GetOriginalLevel()==lvl
end
function Card.IsPreviousLevelOnField(c,lvl)
	return c:HasLevel() and c:GetPreviousLevelOnField()==lvl
end

function Card.IsOriginalRank(c,rank)
	return c:HasRank() and c:GetOriginalRank()==rank
end
function Card.IsPreviousRankOnField(c,rank)
	return c:HasRank() and c:GetPreviousRankOnField()==rank
end

function Card.IsScale(c,...)
	for _,scale in ipairs({...}) do
		if c:GetScale()==scale then return true end
	end
	return false
end

function Card.IsNormalSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_NORMAL)
end
function Card.IsTributeSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_TRIBUTE)
end
function Card.IsFlipSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_FLIP)
end
function Card.IsGeminiSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_GEMINI)
end
function Card.IsSpecialSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_SPECIAL)
end
function Card.IsRitualSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_RITUAL)
end
function Card.IsFusionSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_FUSION)
end
function Card.IsSynchroSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_SYNCHRO)
end
function Card.IsXyzSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_XYZ)
end
function Card.IsPendulumSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_PENDULUM)
end
function Card.IsLinkSummoned(c)
	return c:IsSummonType(SUMMON_TYPE_LINK)
end

function Card.IsPreviousAttributeOnField(c,attr)
	return c:GetPreviousAttributeOnField()&attr>0
end
function Card.IsPreviousRaceOnField(c,race)
	return c:GetPreviousRaceOnField()&race>0
end
function Card.IsPreviousTypeOnField(c,card_type)
	return c:GetPreviousTypeOnField()&card_type>0
end
function Card.IsPreviousCodeOnField(c,...)
	local code1,code2=c:GetPreviousCodeOnField()
	local codes={...}
	for _,code in ipairs(codes) do
		if code1==code or code2==code then
			return true
		end
	end
	return false
end
function Card.IsPreviousSequence(c,seq)
	return c:GetPreviousSequence()==seq
end

function Card.IsOwner(c,player)
	return c:GetOwner()==player
end

function Card.IsBattlePosition(c,pos)
	return c:GetBattlePosition()==pos
end

function Card.HasCounter(c,counter)
	return c:GetCounter(counter)>0
end
function Card.HasEquipCard(c)
	return c:GetEquipCount()>0
end
function Card.IsCoLinked(c,count)
	count=count or 1
	return c:GetMutualLinkedGroupCount()>=count
end

function Card.IsDestination(c,dest)
	return c:GetDestination()==dest
end
function Card.IsLeaveFieldDest(c,dest)
	return c:GetLeaveFieldDest()==dest
end

function Card.IsFieldID(c,fid)
	return c:GetFieldID()==fid
end
function Card.IsRealFieldID(c,fid)
	return c:GetRealFieldID()==fid
end

--Returns true if the reason card of "c" is "rc"
function Card.IsReasonCard(rc,c)
	return c:GetReasonCard()==rc
end
function Card.IsReasonEffect(c,eff)
	return c:GetReasonEffect()==eff
end
function Card.IsReasonPlayer(c,player)
	return c:GetReasonPlayer()==player
end

local function setcodecondition(e)
	local c=e:GetHandler()
	local label=e:GetLabel()
	if label>0 and c:GetOriginalCodeRule()==label then
		return c:IsCode(c:GetOriginalCodeRule())
	else
		return true
	end
end

function Card.AddSetcodesRule(c,code,copyable,...)
	local prop=0
	if not copyable then prop=EFFECT_FLAG_UNCOPYABLE end
	local t={}
	for _,setcode in pairs({...}) do
		local e=Effect.CreateEffect(c)
		e:SetType(EFFECT_TYPE_SINGLE)
		e:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+prop)
		e:SetCode(EFFECT_ADD_SETCODE)
		e:SetValue(setcode)
		e:SetLabel(code)
		e:SetCondition(setcodecondition)
		c:RegisterEffect(e)
		table.insert(t,e)
	end
	return t
end

function Card.CheckAdjacent(c)
	local p=c:GetControler()
	local seq=c:GetSequence()
	if seq>4 then return false end
	return (seq>0 and Duel.CheckLocation(p,LOCATION_MZONE,seq-1))
		or (seq<4 and Duel.CheckLocation(p,LOCATION_MZONE,seq+1))
end

function Card.SelectAdjacent(c,sel_player)
	local seq=c:GetSequence()
	if seq>4 then return end
	local flag=0
	local targ_player=c:GetControler()
	if seq>0 and Duel.CheckLocation(targ_player,LOCATION_MZONE,seq-1) then flag=flag|(0x1<<seq-1) end
	if seq<4 and Duel.CheckLocation(targ_player,LOCATION_MZONE,seq+1) then flag=flag|(0x1<<seq+1) end
	if flag==0 then return end
	local sel_player=sel_player==nil and targ_player or sel_player
	local loc1=targ_player==sel_player and LOCATION_MZONE or 0
	local loc2=loc1==0 and LOCATION_MZONE or 0
	local shift=loc2*4
	Duel.Hint(HINT_SELECTMSG,sel_player,HINTMSG_TOZONE)
	local zone=(Duel.SelectDisableField(sel_player,1,loc1,loc2,~(flag<<shift)))>>shift
	Duel.Hint(HINT_ZONE,targ_player,zone)
	return math.log(zone,2)
end

function Card.MoveAdjacent(c,sel_player)
	local seq=c:GetSequence()
	if seq>4 then return end
	local flag=0
	local targ_player=c:GetControler()
	if seq>0 and Duel.CheckLocation(targ_player,LOCATION_MZONE,seq-1) then flag=flag|(0x1<<seq-1) end
	if seq<4 and Duel.CheckLocation(targ_player,LOCATION_MZONE,seq+1) then flag=flag|(0x1<<seq+1) end
	if flag==0 then return end
	local sel_player=sel_player==nil and targ_player or sel_player
	local loc1=targ_player==sel_player and LOCATION_MZONE or 0
	local loc2=loc1==0 and LOCATION_MZONE or 0
	local shift=loc2*4
	Duel.Hint(HINT_SELECTMSG,sel_player,HINTMSG_TOZONE)
	local zone=Duel.SelectDisableField(sel_player,1,loc1,loc2,~(flag<<shift))
	Duel.MoveSequence(c,math.log(zone>>shift,2))
end

function Card.IsColumn(c,seq,tp,loc)
	if not c:IsOnField() then return false end
	local cseq=c:GetSequence()
	local seq=seq
	local loc=loc or c:GetLocation()
	local tp=tp or c:GetControler()
	if c:IsLocation(LOCATION_MZONE) then
		if cseq==5 then cseq=1 end
		if cseq==6 then cseq=3 end
	else
		if cseq==6 then cseq=5 end
	end
	if loc==LOCATION_MZONE then
		if seq==5 then seq=1 end
		if seq==6 then seq=3 end
	else
		if seq==6 then seq=5 end
	end
	if c:IsControler(tp) then
		return cseq==seq
	else
		return cseq==4-seq
	end
end

function Card.UpdateAttack(c,amt,reset,rc,reset_count)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	reset_count=reset_count or 1
	local atk=c:GetAttack()
	--Increase or decrease its ATK by the given value
	local e1=Effect.CreateEffect(rc)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_UPDATE_ATTACK)
	e1:SetValue(amt)
	e1:SetReset(reset,reset_count)
	c:RegisterEffect(e1)
	return c:GetAttack()-atk
end

function Card.UpdateDefense(c,amt,reset,rc,reset_count)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	reset_count=reset_count or 1
	local def=c:GetDefense()
	--Increase or decrease its DEF by the given value
	local e1=Effect.CreateEffect(rc)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_UPDATE_DEFENSE)
	e1:SetValue(amt)
	e1:SetReset(reset,reset_count)
	c:RegisterEffect(e1)
	return c:GetDefense()-def
end

function Card.UpdateLevel(c,amt,reset,rc)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	local lv=c:GetLevel()
	if c:IsLevelBelow(2147483647) then
		if lv+amt<=0 then amt=-(lv-1) end --Unlike ATK, if amt is too much should reduce as much as possible
		local e1=Effect.CreateEffect(rc)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_LEVEL)
		e1:SetValue(amt)
		e1:SetReset(reset)
		c:RegisterEffect(e1)
		return c:GetLevel()-lv
	end
	return 0
end

function Card.UpdateRank(c,amt,reset,rc)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	local rk=c:GetRank()
	if c:IsRankBelow(2147483647) then
		if rk+amt<=0 then amt=-(rk-1) end --See Card.UpdateLevel
		local e1=Effect.CreateEffect(rc)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_RANK)
		e1:SetValue(amt)
		e1:SetReset(reset)
		c:RegisterEffect(e1)
		return c:GetRank()-rk
	end
	return 0
end

function Card.UpdateLink(c,amt,reset,rc)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	local lk=c:GetLink()
	if c:IsLinkBelow(2147483647) then
		if lk+amt<=0 then amt=-(lk-1) end --See Card.UpdateLevel
		local e1=Effect.CreateEffect(rc)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_LINK)
		e1:SetValue(amt)
		e1:SetReset(reset)
		c:RegisterEffect(e1)
		return c:GetLink()-lk
	end
	return 0
end

function Card.UpdateScale(c,amt,reset,rc)
	rc=rc or c
	local r=(c==rc) and RESETS_STANDARD_DISABLE or RESETS_STANDARD
	reset=reset or RESET_EVENT+r
	local scl=c:GetLeftScale()
	if scl then
		if scl+amt<=0 then amt = -(scl-1) end --See Card.UpdateLevel
		local e1=Effect.CreateEffect(rc)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_LSCALE)
		e1:SetValue(amt)
		e1:SetReset(reset)
		c:RegisterEffect(e1)
		local e2=e1:Clone()
		e2:SetCode(EFFECT_UPDATE_RSCALE)
		c:RegisterEffect(e2)
		return c:GetLeftScale()-scl
	end
	return 0
end

function Card.GetToBeLinkedZone(tc,c,tp,clink,emz)
	local zone=0
	local seq=tc:GetSequence()
	if tc:IsLocation(LOCATION_MZONE) and tc:IsControler(tp) then
		if c:IsLinkMarker(LINK_MARKER_LEFT) and seq < 4 and (not clink or tc:IsLinkMarker(LINK_MARKER_RIGHT)) then zone=zone|(1<<seq+1) end
		if c:IsLinkMarker(LINK_MARKER_RIGHT) and seq > 0 and seq <= 4 and (not clink or tc:IsLinkMarker(LINK_MARKER_LEFT)) then zone=zone|(1<<seq-1) end
		if c:IsLinkMarker(LINK_MARKER_TOP_RIGHT) and (seq == 5 or seq == 6) and (not clink or tc:IsLinkMarker(LINK_MARKER_BOTTOM_LEFT)) then zone=zone|(1<<2*(seq-5)) end
		if c:IsLinkMarker(LINK_MARKER_TOP) and (seq == 5 or seq == 6) and (not clink or tc:IsLinkMarker(LINK_MARKER_BOTTOM)) then zone=zone|(1<<2*(seq-5)+1) end
		if c:IsLinkMarker(LINK_MARKER_TOP_LEFT) and (seq == 5 or seq == 6) and (not clink or tc:IsLinkMarker(LINK_MARKER_BOTTOM_RIGHT)) then zone=zone|(1<<2*(seq-5)+2) end
		if emz and c:IsLinkMarker(LINK_MARKER_BOTTOM_LEFT) and (seq == 0 or seq == 2) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_RIGHT)) then zone=zone|(1<<5+seq/2) end
		if emz and c:IsLinkMarker(LINK_MARKER_BOTTOM) and (seq == 1 or seq == 3) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP)) then zone=zone|(1<<5+(seq-1)/2) end
		if emz and c:IsLinkMarker(LINK_MARKER_BOTTOM_RIGHT) and (seq == 2 or seq == 4) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_LEFT)) then zone=zone|(1<<5+(seq-2)/2) end
	elseif tc:IsLocation(LOCATION_MZONE) then
		if c:IsLinkMarker(LINK_MARKER_TOP_RIGHT) and (seq == 5 or seq == 6 or (emz and (seq == 0 or seq == 2))) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_RIGHT)) then
			if seq == 5 or seq == 6 then
				zone=zone|(1<<-2*(seq-5)+2)
			else
				zone=zone|(1<<-seq/2+6)
			end
		end
		if c:IsLinkMarker(LINK_MARKER_TOP) and (seq == 5 or seq == 6 or (emz and (seq == 1 or seq == 3))) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP)) then
			if seq == 5 or seq == 6 then
				zone=zone|(1<<-2*(seq-5)+3)
			else
				zone=zone|(1<<-(seq-1)/2+6)
			end
		end
		if c:IsLinkMarker(LINK_MARKER_TOP_LEFT) and (seq == 2 or seq == 4 or (emz and (seq == 2 or seq == 4))) and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_LEFT)) then
			if seq == 5 or seq == 6 then
				zone=zone|(1<<-2*(seq-5)+4)
			else
				zone=zone|(1<<-(seq-2)/2+6)
			end
		end
	elseif tc:IsLocation(LOCATION_SZONE) and tc:IsControler(tp) then
		if c:IsLinkMarker(LINK_MARKER_BOTTOM_LEFT) and seq < 4 and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_RIGHT)) then zone=zone|(1<<(seq+1)) end
		if c:IsLinkMarker(LINK_MARKER_BOTTOM) and seq <= 4 and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP)) then zone=zone|(1<<seq) end
		if c:IsLinkMarker(LINK_MARKER_BOTTOM_RIGHT) and seq > 0 and seq <= 4 and (not clink or tc:IsLinkMarker(LINK_MARKER_TOP_LEFT)) then zone=zone(1<<(seq-1)) end
	end
	return zone
end

function Card.GetScale(c)
	if not c:IsType(TYPE_PENDULUM) then return 0 end
	local sc=0
	if c:IsLocation(LOCATION_PZONE) then
		local seq=c:GetSequence()
		if seq==0 --mr4+ pzones
		or seq==1 --three columns field pzones
		or seq==6 --mr3 pzones
		then sc=c:GetLeftScale() else sc=c:GetRightScale() end
	else
		sc=c:GetLeftScale()
	end
	return sc
end

function Card.IsOddScale(c)
	if not c:IsType(TYPE_PENDULUM) then return false end
	return c:GetScale() % 2 ~= 0
end

function Card.IsEvenScale(c)
	if not c:IsType(TYPE_PENDULUM) then return false end
	return c:GetScale() % 2 == 0
end

function Card.CanSummonOrSet(...)
	return Card.IsSummonable(...) or Card.IsMSetable(...)
end

function Card.IsBattleDestroyed(c)
	return c:IsStatus(STATUS_BATTLE_DESTROYED) and c:IsReason(REASON_BATTLE)
end

function Card.IsInMainMZone(c,tp)
	return c:IsLocation(LOCATION_MMZONE) and (not tp or c:IsControler(tp))
end

function Card.IsInExtraMZone(c,tp)
	return c:IsLocation(LOCATION_EMZONE) and (not tp or c:IsControler(tp))
end

function Card.AnnounceAnotherAttribute(c,tp)
	local att=c:GetAttribute()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATTRIBUTE)
	return Duel.AnnounceAttribute(tp,1,att&(att-1)==0 and (~att&ATTRIBUTE_ALL) or ATTRIBUTE_ALL)
end

function Card.IsAttributeExcept(c,att,scard,sumtype,playerid)
	sumtype=sumtype==nil and 0 or sumtype
	playerid=playerid==nil and PLAYER_NONE or playerid
	local _att=c:GetAttribute(scard,sumtype,playerid)
	return (_att&att)~=_att
end

function Card.AnnounceAnotherRace(c,tp)
	local race=c:GetRace()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RACE)
	return Duel.AnnounceRace(tp,1,race&(race-1)==0 and (~race&RACE_ALL) or RACE_ALL)
end

function Card.IsRaceExcept(c,race,scard,sumtype,playerid)
	sumtype=sumtype==nil and 0 or sumtype
	playerid=playerid==nil and PLAYER_NONE or playerid
	local _race=c:GetRace(scard,sumtype,playerid)
	return (_race&race)~=_race
end

--Checks whether the card is located at any of the sequences passed as arguments.
function Card.IsSequence(c,...)
	local arg={...}
	local seq=c:GetSequence()
	for _,v in ipairs(arg) do
		if seq==v then return true end
	end
	return false
end

--Checks wheter a card has a level or not
--For Links: false. For Xyzs: false, except if affected by  "EFFECT_RANK_LEVEL..." effects
--For Dark Synchros: true, because they have a negative level. For level 0: true, because 0 is a value
function Card.HasLevel(c)
	if c:IsMonster() then
		return c:GetType()&TYPE_LINK~=TYPE_LINK
			and (c:GetType()&TYPE_XYZ~=TYPE_XYZ and not (c:IsHasEffect(EFFECT_RANK_LEVEL) or c:IsHasEffect(EFFECT_RANK_LEVEL_S)))
			and not c:IsStatus(STATUS_NO_LEVEL)
	elseif c:IsOriginalType(TYPE_MONSTER) then
		return not (c:IsOriginalType(TYPE_XYZ+TYPE_LINK) or c:IsStatus(STATUS_NO_LEVEL))
	end
	return false
end
--Returns true if the card "c" has a Rank
function Card.HasRank(c)
	if c:IsMonster() then
		return c:IsType(TYPE_XYZ) or (c:HasLevel() and (c:IsHasEffect(EFFECT_LEVEL_RANK) or c:IsHasEffect(EFFECT_LEVEL_RANK_S)))
	elseif c:IsOriginalType(TYPE_MONSTER) then
		return c:IsOriginalType(TYPE_XYZ)
	end
	return false
end
--Returns true if the card "c" has DEF
function Card.HasDefense(c)
	if c:IsMonster() then
		return not (c:IsType(TYPE_LINK) or c:IsMaximumMode())
	elseif c:IsOriginalType(TYPE_MONSTER) then
		return not c:IsOriginalType(TYPE_LINK)
	end
	return false
end

--Returns true if the Card "c" has the flag effect with code "id"
function Card.HasFlagEffect(c,id,ct)
	return c:GetFlagEffect(id)>=(ct or 1)
end
--Returns true if the player "tp" has the flag effect with code "id"
function Duel.HasFlagEffect(tp,id,ct)
	return Duel.GetFlagEffect(tp,id)>=(ct or 1)
end

--Negates the effect of the selected card.
--Useful to reduce clutter with effects like "but its effects are negated".
function Card.NegateEffects(tc,c,reset,negates_cards,ct)
	if not reset then reset=RESET_EVENT|RESETS_STANDARD end
	reset=reset|(RESET_EVENT|RESETS_STANDARD)
	local trap_monster_chk=negates_cards and tc:IsType(TYPE_TRAPMONSTER)
	if trap_monster_chk then reset=reset&~(RESET_TOFIELD|RESET_LEAVE|RESET_TURN_SET) end
	if not ct then ct=1 end
	Duel.NegateRelatedChain(tc,RESET_TURN_SET)
	--Negate its effects
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetCode(EFFECT_DISABLE)
	e1:SetReset(reset,ct)
	tc:RegisterEffect(e1)
	local e2=e1:Clone()
	e2:SetCode(EFFECT_DISABLE_EFFECT)
	e2:SetValue(RESET_TURN_SET)
	tc:RegisterEffect(e2)
	if trap_monster_chk then
		local e3=e1:Clone()
		e3:SetCode(EFFECT_DISABLE_TRAPMONSTER)
		tc:RegisterEffect(e3)
	end
end

function Card.GetMetatable(c,currentCode)
	if currentCode then return _G["c" .. c:GetCode()] end
	return c.__index
end

function Duel.GetMetatable(code)
	return _G["c" .. code]
end

-- Load the target's card metatable in the duel, and makes so that
-- the current loaded one gets replaced by it.
-- This will basically make the script that called this function behave
-- like script loading for alt arts work
function Duel.LoadCardScriptAlias(code)
	for key in pairs(self_table) do
		if key~="__index" and key~="__tostring" then
			error("Duel.LoadCardScriptAlias must be called in an empty script context",2)
		end
	end
	local newtable=Duel.LoadCardScript(code)
	rawset(self_table,"__index",newtable)
	_G["c"..self_code] = newtable
end

function Duel.LoadCardScript(code)
	if type(code)=="number" then
		code="c"..code..".lua"
	elseif type(code)~="string" then
		error("Parameter 1 should be \\"number\\" or \\"string\\"",2)
	end
	local card=string.sub(code,0,string.len(code)-4)
	if not _G[card] then
		local oldtable,oldcode=GetID()
		_G[card] = {}
		self_table=_G[card]
		setmetatable(self_table, Card)
		rawset(self_table,"__index",self_table)
		self_table.__tostring=Debug.CardToStringWrapper
		self_code=tonumber(string.sub(card,2))
		Duel.LoadScript(code)
		self_table=oldtable
		self_code=oldcode
	end
	return _G[card]
end


function Effect.IsMonsterEffect(e)
	return e:IsActiveType(TYPE_MONSTER)
end

function Effect.IsSpellEffect(e)
	return e:IsActiveType(TYPE_SPELL)
end

function Effect.IsTrapEffect(e)
	return e:IsActiveType(TYPE_TRAP)
end

function Effect.IsSpellTrapEffect(e)
	return e:IsActiveType(TYPE_SPELL|TYPE_TRAP)
end

function Effect.IsGlobalEffect(e)
	return e:GetOwner():IsCode(0)
end


bit={}
function bit.band(a,b)
	return a&b
end
function bit.bor(a,b)
	return a|b
end
function bit.bxor(a,b)
	return a~b
end
function bit.lshift(a,b)
	return a<<b
end
function bit.rshift(a,b)
	return a>>b
end
function bit.bnot(a)
	return ~a
end

local function fieldargs(f,width)
	local w=width or 1
	assert(f>=0,"field cannot be negative")
	assert(w>0,"width must be positive")
	assert(f+w<=64,"trying to access non-existent bits")
	return f,~(-1<<w)
end

function bit.extract(r,field,width)
	local f,m=fieldargs(field,width)
	return (r>>f)&m
end

function bit.replace(r,v,field,width)
	local f,m=fieldargs(field,width)
	return (r&~(m<<f))|((v&m)<< f)
end

function Auxiliary.Stringid(code,id)
	return (id&0xfffff)|code<<20
end

function Group.ForEach(g,f,...)
	for tc in aux.Next(g) do
		f(tc,...)
	end
end

function Auxiliary.Next(g)
	local first=true
	return	function()
				if first then first=false return g:GetFirst()
				else return g:GetNext() end
			end
end
Group.Iter=Auxiliary.Next

--used for Material Types Filter Bool (works for IsRace, IsAttribute, IsType)
function Auxiliary.FilterSummonCode(...)
	local params={...}
	return	function(c,scard,sumtype,tp)
				return c:IsSummonCode(scard,sumtype,tp,table.unpack(params))
			end
end

local function GetMulti(tab,key,...)
	if not key then return nil end
	return (tab[key]~=nil and tab[key]) or GetMulti(tab,...)
end
function Auxiliary.ParamsFromTable(tab,key,...)
	if key then
		local val
		if type(key)=="table" then
			val=GetMulti(tab,table.unpack(key))
		else
			val=tab[key]
		end
		if ... then
			return val,Auxiliary.ParamsFromTable(tab,...)
		else
			if key == "vaargs" and type(val)=="table" then
				return table.unpack(val)
			end
			return val
		end
	end
end
function aux.FunctionWithNamedArgs(f,...)
	local args={...}
	return function(tab,...)
		if type(tab)=="table" then
			return f(Auxiliary.ParamsFromTable(tab,table.unpack(args)))
		else
			return f(tab,...)
		end
	end
end
function Auxiliary.GetExtraMaterials(tp,mustg,sc,summon_type)
	local tg=Group.CreateGroup()
	mustg = mustg or Group.CreateGroup()
	local eff={Duel.GetPlayerEffect(tp,EFFECT_EXTRA_MATERIAL)}
	local t={}
	for _,te in ipairs(eff) do
		if te:CheckCountLimit(tp) then
			local eg=te:GetValue()(0,summon_type,te,tp,sc)-mustg
			eg:KeepAlive()
			tg=tg+eg
			local efun=te:GetOperation() or aux.TRUE
			table.insert(t,{eg,efun,te})
		end
	end
	return t,tg
end
function Auxiliary.CheckValidExtra(c,tp,sg,mg,lc,emt,filt)
	local res=false
	filt=filt or {}
	for _,ex in ipairs(emt) do
		if ex[1]:IsContains(c) and ex[2](c,ex[3],tp,sg,mg,lc,ex[1],0) then
			res=true
			table.insert(filt,ex)
		end
	end
	return res
end
function Auxiliary.DeleteExtraMaterialGroups(emt)
	for _,ex in ipairs(emt) do
		if ex[3]:GetValue() then
			ex[3]:GetValue()(2,nil,ex[3],ex[1])
		end
		ex[1]:DeleteGroup()
	end
end
function Auxiliary.GetMustBeMaterialGroup(tp,eg,sump,sc,g,r)
	--- eg all default materials, g - valid materials
	local eff={Duel.GetPlayerEffect(tp,EFFECT_MUST_BE_MATERIAL)}
	local sg=Group.CreateGroup()
	for _,te in ipairs(eff) do
		local val=type(te:GetValue())=='function' and te:GetValue()(te,eg,sump,sc,g) or te:GetValue()
		if val&r>0 then
			sg:AddCard(te:GetHandler())
		end
	end
	return sg
end

--for additional registers
Card.RegisterEffect=(function()
	local oldf=Card.RegisterEffect
	return function(c,e,forced,...)
		local reg_e=oldf(c,e,forced)
		if not reg_e or reg_e<=0 then return reg_e end
		local prop=EFFECT_FLAG_CANNOT_DISABLE|EFFECT_FLAG_IGNORE_IMMUNE|EFFECT_FLAG_SET_AVAILABLE
		if e:IsHasProperty(EFFECT_FLAG_UNCOPYABLE) then prop=prop|EFFECT_FLAG_UNCOPYABLE end
		local resetflag,resetcount=e:GetReset()
		for _,code in ipairs({...}) do
			local e2=Effect.CreateEffect(c)
			e2:SetType(EFFECT_TYPE_SINGLE)
			e2:SetProperty(prop,EFFECT_FLAG2_MAJESTIC_MUST_COPY)
			e2:SetCode(code)
			e2:SetLabelObject(e)
			e2:SetLabel(c:GetOriginalCode())
			if resetflag and resetcount then
				e2:SetReset(resetflag,resetcount)
			elseif resetflag then
				e2:SetReset(resetflag)
			end
			c:RegisterEffect(e2)
		end
		return reg_e
	end
end)()

function Card.GetMarkedEffects(c,code)
	local effs={}
	for _,flag_eff in ipairs({c:GetOwnEffects()}) do
		if flag_eff:GetCode()==code and flag_eff:IsHasType(EFFECT_TYPE_SINGLE) then
			local eff=flag_eff:GetLabelObject()
			if eff then table.insert(effs,eff) end
		end
	end
	return effs
end

function Card.ListsCodeAsMaterial(c,...)
	if not c.material then return false end
	local codes={...}
	for _,code in ipairs(codes) do
		for _,mcode in ipairs(c.material) do
			if code==mcode then return true end
		end
	end
	return false
end
local function MatchSetcode(set_code,to_match)
	return (set_code&0xfff)==(to_match&0xfff) and (set_code&to_match)==set_code;
end
function Card.ListsArchetypeAsMaterial(c,...)
	if not c.material_setcode then return false end
	local setcodes={...}
	for _,setcode in ipairs(setcodes) do
		if type(c.material_setcode)=='table' then
			for _,v in ipairs(c.material_setcode) do
				if MatchSetcode(setcode,v) then return true end
			end
		else
			if MatchSetcode(setcode,c.material_setcode) then return true end
		end
	end
	return false
end
--Returns true if the Card "c" specifically lists any of the card IDs in "..."
function Card.ListsCode(c,...)
	if c.listed_names then
		local codes={...}
		for _,wanted in ipairs(codes) do
			for _,cardcode in ipairs(c.listed_names) do
				if wanted==cardcode then return true end
			end
		end
	elseif c.fit_monster then
		local codes={...}
		for _,wanted in ipairs(codes) do
			for _,listed in ipairs(c.fit_monster) do
				if wanted==listed then return true end
			end
		end
	end
	return false
end
--Returns true if the Card "c" specifically lists the name of a card that is part of an archetype in "..."
function Card.ListsCodeWithArchetype(c,...)
	if not c.listed_names then return false end
	local setcodes={...}
	for _,cardcode in ipairs(c.listed_names) do
		local match_setcodes={Duel.GetCardSetcodeFromCode(cardcode)}
		if #match_setcodes>0 then
			for _,setcode in ipairs(setcodes) do
				for _,to_match in ipairs(match_setcodes) do
					if MatchSetcode(setcode,to_match) then return true end
				end
			end
		end
	end
	return false
end
--Returns true if the Card "c" specifically lists any of the card types in "..."
function Card.ListsCardType(c,...)
	if not c.listed_card_types then return false end
	local card_types={...}
	for _,typ in ipairs(card_types) do
		for _,typp in ipairs(c.listed_card_types) do
			if (typ&typp)~=0 then return true end
		end
	end
	return false
end
--Returns true if the Card "c" lists any of the setcodes passed in "..."
function Card.ListsArchetype(c,...)
	if not c.listed_series then return false end
	local listed_archetypes={...}
	for _,wanted in ipairs(listed_archetypes) do
		for _,listed in ipairs(c.listed_series) do
			if wanted==listed then return true end
		end
	end
	return false
end
--"Can be negated" check for monsters
function Card.IsNegatableMonster(c)
	return c:IsFaceup() and not c:IsDisabled() and (not c:IsNonEffectMonster() or c:GetOriginalType()&TYPE_EFFECT~=0)
end
--"Can be negated" check for Spells/Traps
function Card.IsNegatableSpellTrap(c)
	return c:IsFaceup() and not c:IsDisabled() and c:IsSpellTrap()
end
--"Can be negated" check for cards
function Card.IsNegatable(c)
	return c:IsNegatableMonster() or c:IsNegatableSpellTrap()
end
--condition of EVENT_BATTLE_DESTROYING
function Auxiliary.bdcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:IsRelateToBattle()
end
--condition of EVENT_BATTLE_DESTROYING + opponent monster
function Auxiliary.bdocon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:IsRelateToBattle() and c:IsStatus(STATUS_OPPO_BATTLE)
end
--condition of EVENT_BATTLE_DESTROYING + to_grave
function Auxiliary.bdgcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local bc=c:GetBattleTarget()
	return c:IsRelateToBattle() and bc:IsLocation(LOCATION_GRAVE) and bc:IsMonster()
end
--condition of EVENT_BATTLE_DESTROYING + opponent monster + to_grave
function Auxiliary.bdogcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local bc=c:GetBattleTarget()
	return c:IsRelateToBattle() and c:IsStatus(STATUS_OPPO_BATTLE) and bc:IsLocation(LOCATION_GRAVE) and bc:IsMonster()
end
--condition of EVENT_TO_GRAVE + destroyed_by_opponent_from_field
function Auxiliary.dogcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:IsPreviousControler(tp) and c:IsReason(REASON_DESTROY) and rp==1-tp
end
--condition of "except the turn this card was sent to the Graveyard"
function Auxiliary.exccon(e)
	return Duel.GetTurnCount()~=e:GetHandler():GetTurnID() or e:GetHandler():IsReason(REASON_RETURN)
end
--flag effect for spell counter
function Auxiliary.chainreg(e,tp,eg,ep,ev,re,r,rp)
	if e:GetHandler():GetFlagEffect(1)==0 then
		e:GetHandler():RegisterFlagEffect(1,RESET_EVENT+RESETS_STANDARD-RESET_TURN_SET+RESET_CHAIN,0,1)
	end
end
--default filter for EFFECT_CANNOT_BE_BATTLE_TARGET
function Auxiliary.imval1(e,c)
	return not c:IsImmuneToEffect(e)
end
--default filter for EFFECT_CANNOT_BE_BATTLE_TARGET + opponent
function Auxiliary.imval2(e,c)
	return Auxiliary.imval1(e,c) and c:GetControler()~=e:GetHandlerPlayer()
end
--filter for EFFECT_CANNOT_BE_EFFECT_TARGET + opponent
function Auxiliary.tgoval(e,re,rp)
	return rp~=e:GetHandlerPlayer()
end
--filter for EFFECT_INDESTRUCTABLE_EFFECT + self
function Auxiliary.indsval(e,re,rp)
	return rp==e:GetHandlerPlayer()
end
--filter for EFFECT_INDESTRUCTABLE_EFFECT + opponent
function Auxiliary.indoval(e,re,rp)
	return rp==1-e:GetHandlerPlayer()
end
--filter for non-zero ATK monsters
function Card.HasNonZeroAttack(c)
	return c:IsFaceup() and c:GetAttack()>0
end
--filter for non-zero DEF monsters
function Card.HasNonZeroDefense(c)
	return c:IsFaceup() and c:GetDefense()>0
end
--flag effect for summon/sp_summon turn
function Auxiliary.sumreg(e,tp,eg,ep,ev,re,r,rp)
	local code=e:GetLabel()
	for tc in aux.Next(eg) do
		if tc:GetOriginalCode()==code then
			tc:RegisterFlagEffect(code,RESETS_STANDARD_PHASE_END,0,1)
		end
	end
end
function Auxiliary.sumlimit(sumtype)
	return function(e,se,sp,st)
		return (st&sumtype)==sumtype
	end
end
--sp_summon condition for fusion monster
function Auxiliary.fuslimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_FUSION)(e,se,sp,st)
end
--sp_summon condition for ritual monster
function Auxiliary.ritlimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_RITUAL)(e,se,sp,st)
end
--sp_summon condition for synchro monster
function Auxiliary.synlimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_SYNCHRO)(e,se,sp,st)
end
--sp_summon condition for xyz monster
function Auxiliary.xyzlimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_XYZ)(e,se,sp,st)
end
--sp_summon condition for pendulum monster
function Auxiliary.penlimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_PENDULUM)(e,se,sp,st)
end
--sp_summon condition for link monster
function Auxiliary.lnklimit(e,se,sp,st)
	return aux.sumlimit(SUMMON_TYPE_LINK)(e,se,sp,st)
end

--Registers a "Cannot be Normal Summoned" Summoning condition to card "c"
function Card.AddCannotBeNormalSummoned(c)
	--Cannot be Normal Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_CANNOT_SUMMON)
	c:RegisterEffect(e0)
	return e0
end

--Registers a "Cannot be Flip Summoned" Summoning condition to card "c"
function Card.AddCannotBeFlipSummoned(c)
	--Cannot be Flip Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_CANNOT_FLIP_SUMMON)
	c:RegisterEffect(e0)
	return e0
end

--Registers a "Cannot be Special Summoned" Summoning condition to card "c"
function Card.AddCannotBeSpecialSummoned(c)
	--Cannot be Special Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	c:RegisterEffect(e0)
	return e0
end

--Registers a "Must be X Summoned" Summoning condition to card "c"
Card.AddMustBeSpecialSummoned=Card.AddCannotBeSpecialSummoned

function Card.AddMustBeSpecialSummonedByCardEffect(c)
	--Must be Special Summoned by card effect
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return sum_eff:IsHasType(EFFECT_TYPE_ACTIONS) end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBeRitualSummoned(c)
	--Must be Ritual Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.ritlimit)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBeFusionSummoned(c)
	--Must be Fusion Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.fuslimit)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBeSynchroSummoned(c)
	--Must be Synchro Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.synlimit)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBeXyzSummoned(c)
	--Must be Xyz Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.xyzlimit)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBePendulumSummoned(c)
	--Must be Pendulum Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.penlimit)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustBeLinkSummoned(c)
	--Must be Link Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(aux.lnklimit)
	c:RegisterEffect(e0)
	return e0
end
--Registers a "Must first be X Summoned" Summoning condition to card "c"
function Card.AddMustFirstBeRitualSummoned(c)
	--Must first be Ritual Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return e:GetHandler():IsStatus(STATUS_PROC_COMPLETE) or (sum_type&SUMMON_TYPE_RITUAL)==SUMMON_TYPE_RITUAL end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustFirstBeFusionSummoned(c)
	--Must first be Fusion Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return not e:GetHandler():IsLocation(LOCATION_EXTRA) or (sum_type&SUMMON_TYPE_FUSION)==SUMMON_TYPE_FUSION end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustFirstBeSynchroSummoned(c)
	--Must first be Synchro Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return not e:GetHandler():IsLocation(LOCATION_EXTRA) or (sum_type&SUMMON_TYPE_SYNCHRO)==SUMMON_TYPE_SYNCHRO end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustFirstBeXyzSummoned(c)
	--Must first be Xyz Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return not e:GetHandler():IsLocation(LOCATION_EXTRA) or (sum_type&SUMMON_TYPE_XYZ)==SUMMON_TYPE_XYZ end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustFirstBePendulumSummoned(c)
	--Must first be Pendulum Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return e:GetHandler():IsStatus(STATUS_PROC_COMPLETE) or (sum_type&SUMMON_TYPE_PENDULUM)==SUMMON_TYPE_PENDULUM end)
	c:RegisterEffect(e0)
	return e0
end
function Card.AddMustFirstBeLinkSummoned(c)
	--Must first be Link Summoned
	local e0=Effect.CreateEffect(c)
	e0:SetType(EFFECT_TYPE_SINGLE)
	e0:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_UNCOPYABLE)
	e0:SetCode(EFFECT_SPSUMMON_CONDITION)
	e0:SetValue(function(e,sum_eff,sum_p,sum_type) return not e:GetHandler():IsLocation(LOCATION_EXTRA) or (sum_type&SUMMON_TYPE_LINK)==SUMMON_TYPE_LINK end)
	c:RegisterEffect(e0)
	return e0
end

--value for EFFECT_CANNOT_BE_MATERIAL
function Auxiliary.cannotmatfilter(val1,...)
	local allowed=val1
	if type(val1)~="table" then allowed={val1,...} end
	local tot=0
	for _,val in pairs(allowed) do
		tot = tot|val
	end
	return function(e,c,sumtype,tp)
		local sum=tot&sumtype
		for _,val in pairs(allowed) do
			if sum==val then return true end
		end
		return false
	end
end
--effects inflicting damage to tp
function Auxiliary.damcon1(e,tp,eg,ep,ev,re,r,rp)
	local e1=Duel.IsPlayerAffectedByEffect(tp,EFFECT_REVERSE_DAMAGE)
	local e2=Duel.IsPlayerAffectedByEffect(tp,EFFECT_REVERSE_RECOVER)
	local rd=e1 and not e2
	local rr=not e1 and e2
	local ex,cg,ct,cp,cv=Duel.GetOperationInfo(ev,CATEGORY_DAMAGE)
	if ex and (cp==tp or cp==PLAYER_ALL) and not rd and not Duel.IsPlayerAffectedByEffect(tp,EFFECT_NO_EFFECT_DAMAGE) then
		return true
	end
	ex,cg,ct,cp,cv=Duel.GetOperationInfo(ev,CATEGORY_RECOVER)
	return ex and (cp==tp or cp==PLAYER_ALL) and rr and not Duel.IsPlayerAffectedByEffect(tp,EFFECT_NO_EFFECT_DAMAGE)
end

function Auxiliary.BeginPuzzle()
	local e1=Effect.GlobalEffect()
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_TURN_END)
	e1:SetCountLimit(1)
	e1:SetOperation(Auxiliary.PuzzleOp)
	Duel.RegisterEffect(e1,0)
	local e2=Effect.GlobalEffect()
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e2:SetCode(EFFECT_SKIP_DP)
	e2:SetTargetRange(1,0)
	Duel.RegisterEffect(e2,0)
	local e3=Effect.GlobalEffect()
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e3:SetCode(EFFECT_SKIP_SP)
	e3:SetTargetRange(1,0)
	Duel.RegisterEffect(e3,0)
end
function Auxiliary.PuzzleOp(e,tp)
	Duel.SetLP(0,0)
end

function Auxiliary.StatChangeDamageStepCondition()
	return not (Duel.IsPhase(PHASE_DAMAGE) and Duel.IsDamageCalculated())
end

--Functions for commonly used costs:
Cost={}

local cost_tables={}

function Cost.SelfBanish(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToRemoveAsCost() end
	Duel.Remove(c,POS_FACEUP,REASON_COST)
end

function Cost.SelfTribute(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsReleasable() end
	Duel.Release(c,REASON_COST)
end

cost_tables.self_tograve={}
function Cost.SelfToGrave(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToGraveAsCost() end
	Duel.SendtoGrave(c,REASON_COST)
end
cost_tables.self_tograve[Cost.SelfToGrave]=true

function Cost.SelfToHand(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToHandAsCost() end
	Duel.SendtoHand(c,nil,REASON_COST)
end

function Cost.SelfToDeck(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToDeckAsCost() end
	Duel.SendtoDeck(c,nil,SEQ_DECKSHUFFLE,REASON_COST)
end

function Cost.SelfToExtra(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToExtraAsCost() end
	Duel.SendtoDeck(c,nil,SEQ_DECKSHUFFLE,REASON_COST)
end

function Cost.SelfReveal(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return not c:IsPublic() end
	Duel.ConfirmCards(1-tp,c)
end

cost_tables.self_discard={}
function Cost.SelfDiscard(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() end
	Duel.SendtoGrave(c,REASON_DISCARD|REASON_COST)
end
cost_tables.self_discard[Cost.SelfDiscard]=true

function Cost.SelfDiscardToGrave(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() and c:IsAbleToGraveAsCost() end
	Duel.SendtoGrave(c,REASON_DISCARD|REASON_COST)
end
cost_tables.self_tograve[Cost.SelfDiscardToGrave]=true
cost_tables.self_discard[Cost.SelfDiscardToGrave]=true

--Aliases for historical reasons:
Cost.SelfRelease=Cost.SelfTribute
Auxiliary.bfgcost=Cost.SelfBanish

function Cost.RemoveCounterFromSelf(counter_type,count)
	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return c:IsCanRemoveCounter(tp,counter_type,count,REASON_COST) end
		c:RemoveCounter(tp,counter_type,count,REASON_COST)
	end
end

function Cost.RemoveCounterFromField(counter_type,count)
	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.IsCanRemoveCounter(tp,1,0,counter_type,count,REASON_COST) end
		Duel.RemoveCounter(tp,1,0,counter_type,count,REASON_COST)
	end
end

cost_tables.self_changepos={}
function Cost.SelfChangePosition(position)
	local function cost_func(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		if chk==0 then return c:IsCanChangePosition() and not c:IsPosition(position) and (position&POS_FACEDOWN==0 or c:IsCanTurnSet()) end
		local fd_chk=c:IsPosition(POS_FACEDOWN) and position&POS_FACEUP>0
		Duel.ChangePosition(c,position)
		if fd_chk then c:SetStatus(STATUS_EFFECT_ENABLED,true) end
	end
	cost_tables.self_changepos[cost_func]=true
	return cost_func
end

function Cost.HintSelectedEffect(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.Hint(HINT_OPSELECTED,1-tp,e:GetDescription())
end

function Cost.Discard(filter,other,min,max,op)
	local min_type=type(min)
	local max_type=type(max)

	local function filter_final(c,e,tp)
		return (not filter or filter(c,e,tp)) and c:IsDiscardable()
	end

	local function cost_func(e,tp,eg,ep,ev,re,r,rp,chk)
		local min_count=(min_type=="function" and min(e,tp))
			or (min==nil and 1)
			or min
		local max_count=(max_type=="function" and max(e,tp))
			or (max==nil and min_count)
			or max
		local exclude=other and e:GetHandler() or nil
		if chk==0 then return min_count>0 and max_count>=min_count
			and Duel.IsExistingMatchingCard(filter_final,tp,LOCATION_HAND,0,min_count,exclude,e,tp) end
		Duel.DiscardHand(tp,filter_final,min_count,max_count,REASON_COST|REASON_DISCARD,exclude,e,tp)
		local cd=e:GetChainData()
		cd.cost_discarded_cards=Duel.GetOperatedGroup()
		if op then
			op(e,tp,cd.cost_discarded_cards)
		end
	end
	return cost_func
end

function Cost.Reveal(filter,other,min,max,op,location)
	local min_type=type(min)
	local max_type=type(max)
	location=location or LOCATION_HAND

	local function filter_final(c,e,tp)
		return (not filter or filter(c,e,tp)) and not c:IsPublic()
	end

	local function cost_func(e,tp,eg,ep,ev,re,r,rp,chk)
		local min_count=(min_type=="function" and min(e,tp))
			or (min==nil and 1)
			or min
		local max_count=(max_type=="function" and max(e,tp))
			or (max==nil and min_count)
			or max
		local exclude=other and e:GetHandler() or nil
		if chk==0 then return min_count>0 and max_count>=min_count
			and Duel.IsExistingMatchingCard(filter_final,tp,location,0,min_count,exclude,e,tp) end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_CONFIRM)
		local g=Duel.SelectMatchingCard(tp,filter_final,tp,location,0,min_count,max_count,exclude,e,tp)
		Duel.ConfirmCards(1-tp,g)
		if g:IsExists(Card.IsLocation,1,nil,LOCATION_HAND) then Duel.ShuffleHand(tp) end
		if g:IsExists(Card.IsLocation,1,nil,LOCATION_DECK) then Duel.ShuffleDeck(tp) end
		if g:IsExists(Card.IsLocation,1,nil,LOCATION_EXTRA) then Duel.ShuffleExtra(tp) end
		if op then op(e,tp,g) end
	end
	return cost_func
end

cost_tables.detach={}
function Cost.DetachFromSelf(min,max,op)
	max=max or min

	local min_type=type(min)
	local max_type=type(max)

	do --Perform some sanity checks, simplifies debugging
		local op_type=type(op)
		if min_type~="number" and min_type~="function" then
			error("Parameter 1 should be an Integer|function",2)
		end
		if max_type~="number" and max_type~="function" then
			error("Parameter 2 should be Integer|function",2)
		end
		if op_type~="nil" and op_type~="function" then
			error("Parameter 3 should be nil|function",2)
		end
	end

	local function cost_func(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		local min_count=min_type=="function" and min(e,tp) or min
		local max_count=max_type=="function" and max(e,tp) or max
		if chk==0 then return min_count>0 and max_count>=min_count and c:CheckRemoveOverlayCard(tp,min_count,REASON_COST) end
		if c:RemoveOverlayCard(tp,min_count,max_count,REASON_COST)>0 then
			local cd=e:GetChainData()
			cd.cost_detached_materials=Duel.GetOperatedGroup()
			if op then
				op(e,cd.cost_detached_materials)
			end
		end
	end

	cost_tables.detach[cost_func]=true
	return cost_func
end

function Cost.DetachChoiceFromSelf(choices,op)
	local choices_type=type(choices)

	do --Perform some sanity checks, simplifies debugging
		if choices_type~="table" and choices_type~="function" then
			error("Parameter 1 should be table|function",2)
		end
		local op_type=type(op)
		if op_type~="nil" and op_type~="function" then
			error("Parameter 2 should be nil|function",2)
		end
	end

	local function cost_func(e,tp,eg,ep,ev,re,r,rp,chk)
		local c=e:GetHandler()
		local final_choices={}
		for _,ct in ipairs(choices_type=="function" and choices(e,tp) or choices) do
			if c:CheckRemoveOverlayCard(tp,ct,REASON_COST) then
				table.insert(final_choices,ct)
			end
		end
		if chk==0 then return #final_choices>0 end
		local amt=final_choices[1]
		if #final_choices>1 then
			--Duel.Hint(HINT_SELECTMSG,tp,) --needs global string
			amt=Duel.AnnounceNumber(tp,final_choices)
		end
		if c:RemoveOverlayCard(tp,amt,amt,REASON_COST)>0 then
			local cd=e:GetChainData()
			cd.cost_detached_materials=Duel.GetOperatedGroup()
			if op then
				op(e,cd.cost_detached_materials)
			end
		end
	end

	cost_tables.detach[cost_func]=true
	return cost_func
end

--check for cards that can stay on the field, but not always
function Auxiliary.RemainFieldCost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	local c=e:GetHandler()
	local cid=Duel.GetChainInfo(0,CHAININFO_CHAIN_ID)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetCode(EFFECT_REMAIN_FIELD)
	e1:SetProperty(EFFECT_FLAG_OATH)
	e1:SetReset(RESET_CHAIN)
	c:RegisterEffect(e1)
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e2:SetCode(EVENT_CHAIN_DISABLED)
	e2:SetOperation(Auxiliary.RemainFieldDisabled)
	e2:SetLabel(cid)
	e2:SetReset(RESET_CHAIN)
	Duel.RegisterEffect(e2,tp)
end

cost_tables.remain_field={}
function Auxiliary.RemainFieldDisabled(e,tp,eg,ep,ev,re,r,rp)
	local cid=Duel.GetChainInfo(ev,CHAININFO_CHAIN_ID)
	if cid~=e:GetLabel() then return end
	if e:GetOwner():IsLocation(LOCATION_ONFIELD) then
		e:GetOwner():CancelToGrave(false)
	end
end
cost_tables.remain_field[aux.RemainFieldCost]=true

local function cost_table_check(key)
	return function(eff) return cost_tables[key][eff:GetCost()] end
end

Effect.HasSelfToGraveCost        = cost_table_check("self_tograve")
Effect.HasSelfDiscardCost        = cost_table_check("self_discard")
Effect.HasDetachCost             = cost_table_check("detach")
Effect.HasSelfChangePositionCost = cost_table_check("self_changepos")
Effect.HasRemainFieldCost        = cost_table_check("remain_field")

--Default cost for "You can pay X LP;"
function Cost.PayLP(lp_value,pay_until)
	if not pay_until then
		if lp_value>=1 then
			--Pay X LP, where X is any number equal to or higher than 1
			return function(e,tp,eg,ep,ev,re,r,rp,chk)
				if chk==0 then return Duel.CheckLPCost(tp,lp_value) end
				Duel.PayLPCost(tp,lp_value)
				e:GetChainData().cost_lp_paid=lp_value
			end
		else
			--Pay a fraction of your LP (half, one third, etc)
			return function(e,tp,eg,ep,ev,re,r,rp,chk)
				if chk==0 then return true end
				local cost_lp_paid=math.floor(Duel.GetLP(tp)*lp_value)
				Duel.PayLPCost(tp,cost_lp_paid)
				e:GetChainData().cost_lp_paid=cost_lp_paid
			end
		end
	else
		--Pay LP so that you have X left
		return function(e,tp,eg,ep,ev,re,r,rp,chk)
			local pay_lp_value=math.floor(Duel.GetLP(tp)-lp_value)
			if chk==0 then return pay_lp_value>0 and Duel.CheckLPCost(tp,pay_lp_value) end
			Duel.PayLPCost(tp,pay_lp_value)
			e:GetChainData().cost_lp_paid=pay_lp_value
		end
	end
end

local function use_limit_cost(reset,soft)
	return function(flag,ct)
		ct=ct or 1
		return function(e,tp,eg,ep,ev,re,r,rp,chk)
			local c=e:GetHandler()
			if chk==0 then return (soft and not c:HasFlagEffect(flag,ct)) or (not soft and not Duel.HasFlagEffect(tp,flag,ct)) end
			if soft then
				c:RegisterFlagEffect(flag,RESET_EVENT|RESETS_STANDARD|reset,0,1)
			else
				Duel.RegisterFlagEffect(tp,flag,reset,0,1)
			end
		end
	end
end

Cost.SoftUseLimitPerChain=use_limit_cost(RESET_CHAIN,true)
Cost.SoftUseLimitPerBattle=use_limit_cost(RESET_PHASE|PHASE_DAMAGE,true)

Cost.HardUseLimitPerChain=use_limit_cost(RESET_CHAIN)
Cost.HardUseLimitPerBattle=use_limit_cost(RESET_PHASE|PHASE_DAMAGE)

--since the ct defaults to one, the "once per chain" variants can be aliases
Cost.SoftOncePerChain=Cost.SoftUseLimitPerChain
Cost.SoftOncePerBattle=Cost.SoftUseLimitPerBattle
Cost.HardOncePerChain=Cost.HardUseLimitPerChain
Cost.HardOncePerBattle=Cost.HardUseLimitPerBattle

function Cost.AND(...)
	local fns={...}

	local function full_cost(e,tp,eg,ep,ev,re,r,rp,chk)
		--when checking, stop at the first falsy value
		if chk==0 then
			for _,fn in ipairs(fns) do
				if not fn(e,tp,eg,ep,ev,re,r,rp,0) then return false end
			end
			return true
		end
		--when executing, stop if a function returns 'false' specifically
		for _,fn in ipairs(fns) do
			if fn(e,tp,eg,ep,ev,re,r,rp,1)==false then
				return false
			end
		end
	end

	for _,t in pairs(cost_tables) do
		for _,fn in ipairs(fns) do
			if t[fn] then t[full_cost]=true end
		end
	end

	return full_cost
end

function Cost.Choice(...)
    --{ { cost_function, desc, additional_check } }
    local choices={...}

    local function full_cost(e,tp,eg,ep,ev,re,r,rp,chk)
        local ops={}
        local has_choice=false
        for _,choice in ipairs(choices) do
            local fn,desc,additional_check=table.unpack(choice)
            local check=fn(e,tp,eg,ep,ev,re,r,rp,0) and (not additional_check or additional_check(e,tp,eg,ep,ev,re,r,rp,0))
            table.insert(ops,{check,desc})
            has_choice=has_choice or check
        end

        if chk==0 then return has_choice end

        local cd=e:GetChainData()
        cd.cost_choice=Duel.SelectEffect(tp,table.unpack(ops))
        choices[cd.cost_choice][1](e,tp,eg,ep,ev,re,r,rp,1)
    end

	for _,t in pairs(cost_tables) do
		t[full_cost]=true
		for _,choice in ipairs(choices) do
			local fn=choice[1]
			if not t[fn] then t[full_cost]=false end
		end
	end

    return full_cost
end

local function check_cost_replace_effect(eff,extracon,e,tp,...)
	if not eff:CheckCountLimit(tp) then return false end
	local val=eff:GetValue()
	return val==1 or (type(val)=="function" and val(eff,extracon,e,tp,...))
end

local function select_cost_replace_effect(tp,effs)
	if #effs==1 then return effs[1] end
	local desctable={}
	for _,_eff in ipairs(effs) do
		table.insert(desctable,_eff:GetDescription())
	end
	local op=Duel.SelectOption(tp,false,table.unpack(desctable))
	return effs[op+1]
end

--if this function returns nil, then the base cost should be used
local function get_cost_replace_effect_to_apply(base_chk,extracon,e,tp,...)
	local effs={}
	for _,eff in ipairs({Duel.GetPlayerEffect(tp,EFFECT_COST_REPLACE)}) do
		if check_cost_replace_effect(eff,extracon,e,tp,...) then table.insert(effs,eff) end
	end

	if #effs==0 then return end

	if #effs==1 then
		if base_chk and not Duel.SelectEffectYesNo(tp,effs[1]:GetHandler()) then return end
		return effs[1]
	end

	local effs_per_card={}
	local eff_handlers=Group.CreateGroup()
	for _,eff in ipairs(effs) do
		local ec=eff:GetHandler()
		eff_handlers:AddCard(ec)
		if not effs_per_card[ec] then effs_per_card[ec]={} end
		table.insert(effs_per_card[ec],eff)
	end

	if #eff_handlers==1 then
		if base_chk and not Duel.SelectEffectYesNo(tp,eff_handlers:GetFirst()) then return end
		return select_cost_replace_effect(tp,effs)
	end

	local g=nil
	while true do
		if base_chk and not Duel.SelectYesNo(tp,98) then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RESOLVEEFFECT)
		g=eff_handlers:Select(tp,1,1,base_chk,nil)
		if g and #g>0 then
			return select_cost_replace_effect(tp,effs_per_card[g:GetFirst()])
		end
	end
end

function Cost.Replaceable(base,extracon)
	extracon=extracon or aux.TRUE

	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		local base_chk=base(e,tp,eg,ep,ev,re,r,rp,0)

		if chk==0 then
			if base_chk then return true end
			for _,eff in ipairs({Duel.GetPlayerEffect(tp,EFFECT_COST_REPLACE)}) do
				if check_cost_replace_effect(eff,extracon,e,tp,eg,ep,ev,re,r,rp,chk) then return true end
			end
			return false
		end

		local eff=get_cost_replace_effect_to_apply(base_chk,extracon,e,tp,eg,ep,ev,re,r,rp,chk)
		if not eff then return base(e,tp,eg,ep,ev,re,r,rp,1) end

		Duel.Hint(HINT_CARD,0,eff:GetHandler():GetOriginalCode())
		local operation=eff:GetOperation()
		if not operation then return eff:UseCountLimit(tp) end
		local res={operation(eff,extracon,e,tp,eg,ep,ev,re,r,rp,chk)}
		eff:UseCountLimit(tp)
		return table.unpack(res)
	end
end

--temporary alias, to be moved to deprecated aliases
Auxiliary.CostWithReplace=Cost.Replaceable

function Card.EquipByEffectLimit(e,c)
	if e:GetOwner()~=c then return false end
	local eff={c:GetCardEffect(89785779+EFFECT_EQUIP_LIMIT)}
	for _,te in ipairs(eff) do
		if te==e:GetLabelObject() then return true end
	end
	return false
end
--register for "Equip to this card by its effect"
function Card.EquipByEffectAndLimitRegister(c,e,tp,tc,code,mustbefaceup)
	local up=false or mustbefaceup
	if not Duel.Equip(tp,tc,c,up) then return false end
	--Add Equip limit
	if code then
		tc:RegisterFlagEffect(code,RESET_EVENT+RESETS_STANDARD,0,0)
	end
	local te=e:GetLabelObject()
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_OWNER_RELATE)
	e1:SetCode(EFFECT_EQUIP_LIMIT)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	e1:SetValue(Card.EquipByEffectLimit)
	e1:SetLabelObject(te)
	tc:RegisterEffect(e1)
	return true
end

--add a anounce digit by digit
function Auxiliary.ComposeNumberDigitByDigit(tp,min,max)
	if min>max then min,max=max,min end
	local mindc=#tostring(min)
	local maxdc=#tostring(max)
	local dbdmin={}
	local dbdmax={}
	local mi=maxdc-1
	local aux=min
	for i=1,maxdc do
		dbdmin[i]=aux//(10^mi)
		aux=aux%(10^mi)
		mi=mi-1
	end
	aux=max
	mi=maxdc-1
	for i=1,maxdc do
		dbdmax[i]=aux//(10^mi)
		aux=aux%(10^mi)
		mi=mi-1
	end
	local chku=true
	local chkl=true
	local dbd={}
	mi=maxdc-1
	for i=1,maxdc do
		local maxval=9
		local minval=0
		if chku and i>1 and dbd[i-1]<dbdmax[i-1] then
			chku=false
		end
		if chkl and i>1 and dbd[i-1]>dbdmin[i-1] then
			chkl=false
		end
		if chku then
			maxval=dbdmax[i]
		end
		if chkl then
			minval=dbdmin[i]
		end
		local r={}
		local j=1
		for k=minval,maxval do
			r[j]=k
			j=j+1
		end
		dbd[i]=Duel.AnnounceNumber(tp,table.unpack(r))
		mi=mi-1
	end
	local number=0
	mi=maxdc-1
	for i=1,maxdc do
		number=number+dbd[i]*10^mi
		mi=mi-1
	end
	return number
end

function Group.GetLinkedZone(g,tp)
	return g:GetBitwiseOr(Card.GetLinkedZone,tp)
end

function Group.GetToBeLinkedZone(g,c,tp,clink,emz)
	return g:GetBitwiseOr(Card.GetToBeLinkedZone,c,tp,clink,emz)
end

function Duel.AnnounceAnotherAttribute(g,tp)
	local att=g:GetBitwiseOr(Card.GetAttribute)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATTRIBUTE)
	return Duel.AnnounceAttribute(tp,1,att&(att-1)==0 and (~att&ATTRIBUTE_ALL) or ATTRIBUTE_ALL)
end

function Duel.AnnounceAnotherRace(g,tp)
	local race=g:GetBitwiseOr(Card.GetRace)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_RACE)
	return Duel.AnnounceRace(tp,1,race&(race-1)==0 and (~race&RACE_ALL) or RACE_ALL)
end

function Auxiliary.ResetEffects(g,eff)
	for c in aux.Next(g) do
		local effs={c:GetCardEffect(eff)}
		for _,v in ipairs(effs) do
			v:Reset()
		end
	end
end

--utility entry for SelectUnselect loops
--returns bool if chk==0, returns Group if chk==1
function Auxiliary.SelectUnselectLoop(c,sg,mg,e,tp,minc,maxc,rescon)
	local res=not rescon
	if #sg>=maxc then return false end
	sg:AddCard(c)
	if rescon then
		local stop
		res,stop=rescon(sg,e,tp,mg,c)
		if stop then
			sg:RemoveCard(c)
			return false
		end
	end
	if #sg<minc then
		res=mg:IsExists(Auxiliary.SelectUnselectLoop,1,sg,sg,mg,e,tp,minc,maxc,rescon)
	elseif #sg<maxc and not res then
		res=mg:IsExists(Auxiliary.SelectUnselectLoop,1,sg,sg,mg,e,tp,minc,maxc,rescon)
	end
	sg:RemoveCard(c)
	return res
end
function Auxiliary.SelectUnselectGroup(g,e,tp,minc,maxc,rescon,chk,seltp,hintmsg,finishcon,breakcon,cancelable)
	local minc=minc or 1
	local maxc=maxc or #g
	if chk==0 then
		if #g<minc then return false end
		local eg=g:Clone()
		for c in g:Iter() do
			if Auxiliary.SelectUnselectLoop(c,Group.CreateGroup(),eg,e,tp,minc,maxc,rescon) then return true end
			eg:RemoveCard(c)
		end
		return false
	end
	local hintmsg=hintmsg or 0
	local sg=Group.CreateGroup()
	while true do
		local finishable = #sg>=minc and (not finishcon or (finishcon(sg,e,tp,g)))
		local mg=g:Filter(Auxiliary.SelectUnselectLoop,sg,sg,g,e,tp,minc,maxc,rescon)
		if (breakcon and breakcon(sg,e,tp,mg)) or #mg<=0 or #sg>=maxc then break end
		Duel.Hint(HINT_SELECTMSG,seltp,hintmsg)
		local tc=mg:SelectUnselect(sg,seltp,finishable,finishable or (cancelable and #sg==0),minc,maxc)
		if not tc then break end
		if sg:IsContains(tc) then
			sg:RemoveCard(tc)
		else
			sg:AddCard(tc)
		end
	end
	return sg
end
--check for Free Monster Zones
function Auxiliary.ChkfMMZ(sumcount)
	return	function(sg,e,tp,mg)
				return Duel.GetMZoneCount(tp,sg)>=sumcount
			end
end

--autocheck for Summoning a Group containing Extra Deck/non-Extra Deck monsters to avoid zone issues
function Auxiliary.MainAndExtraSpSummonLoop(func,sumtype,sump,targetp,nocheck,nolimit,pos,mmz,emz)
	return	function(e,tp,eg,ep,ev,re,r,rp,sg)
				local pos=pos or POS_FACEUP
				local summonp=math.abs(sump-tp)
				local targettp=math.abs(targetp-tp)
				if Duel.GetMasterRule()>=4 then
					local cardtable={}
					local cc=sg:GetFirst()
					while cc do
						table.insert(cardtable,cc)
						cc=sg:GetNext()
					end
					local cardtableclone={table.unpack(cardtable)}
					local mmz=mmz
					if not mmz then
						mmz=0
						for i=0,4 do
							if Duel.GetLocationCount(targettp,LOCATION_MZONE,targettp,LOCATION_REASON_TOFIELD,0x1<<i)>0 then
								mmz=mmz|(0x1<<i)
							end
						end
					end
					if mmz<=0 then return false end
					local emz=emz
					if not emz then
						emz=Duel.GetLinkedZone(tp)
						if Duel.CheckLocation(targettp,LOCATION_MZONE,5) then
							emz=emz|0x20
						end
						if Duel.CheckLocation(targettp,LOCATION_MZONE,6) then
							emz=emz|0x40
						end
					end
					for _,tc in ipairs(cardtableclone) do
						table.remove(cardtable,1)
						local zone=Auxiliary.MainAndExtraGetSummonZones(tc,mmz,emz,e,sumtype,summonp,targettp,nocheck,nolimit,pos,table.unpack(cardtable))
						if zone==0 then return false end
						if not Duel.SpecialSummonStep(tc,sumtype,summonp,targettp,nocheck,nolimit,pos,zone) then return false end
						emz=emz&~(0x1<<tc:GetSequence())
						mmz=mmz&~(0x1<<tc:GetSequence())
						if func then
							func(e,tp,eg,ep,ev,re,r,rp,tc)
						end
					end
					Duel.SpecialSummonComplete()
					return true,sg
				else
					local mmz=mmz
					if not mmz then
						mmz=0x1f
					end
					local emz=emz
					if not emz then
						emz=0x1f
					end
					local tc=sg:GetFirst()
					while tc do
						local zone=tc:IsLocation(LOCATION_EXTRA) and emz or mmz
						if not Duel.SpecialSummonStep(tc,sumtype,summonp,targettp,nocheck,nolimit,pos,zone) then return false end
						if func then
							func(e,tp,eg,ep,ev,re,r,rp,tc)
						end
						tc=sg:GetNext()
					end
					Duel.SpecialSummonComplete()
					return true,sg
				end
			end
end
function Auxiliary.MainAndExtraGetSummonZones(c,mmz,emz,e,sumtype,sump,targetp,nocheck,nolimit,pos,nc,...)
	local zones=0
	if c:IsLocation(LOCATION_EXTRA) then
		for i=0,6 do
			local zone=0x1<<i
			if emz&zone==zone and c:IsCanBeSpecialSummoned(e,sumtype,sump,nocheck,nolimit,pos,targetp,zone)
				and Auxiliary.MainAndExtraZoneCheckBool(nc,mmz&~zone,emz&~zone,e,sumtype,sump,targetp,nocheck,nolimit,pos,...) then
				zones=zones|zone
			end
		end
	else
		for i=0,4 do
			local zone=0x1<<i
			if mmz&zone==zone and c:IsCanBeSpecialSummoned(e,sumtype,sump,nocheck,nolimit,pos,targetp,zone)
				and Auxiliary.MainAndExtraZoneCheckBool(nc,mmz&~zone,emz&~zone,e,sumtype,sump,targetp,nocheck,nolimit,pos,...) then
				zones=zones|zone
			end
		end
	end
	return zones
end
function Auxiliary.MainAndExtraZoneCheckBool(c,mmz,emz,e,sumtype,sump,targetp,nocheck,nolimit,pos,nc,...)
	if not c then return true end
	if c:IsLocation(LOCATION_EXTRA) then
		for i=0,6 do
			local zone=0x1<<i
			if emz&zone==zone and c:IsCanBeSpecialSummoned(e,sumtype,sump,nocheck,nolimit,pos,targetp,zone)
				and Auxiliary.MainAndExtraZoneCheckBool(nc,mmz&~zone,emz&~zone,e,sumtype,sump,targetp,nocheck,nolimit,pos,...) then
				return true
			end
		end
	else
		for i=0,4 do
			local zone=0x1<<i
			if mmz&zone==zone and c:IsCanBeSpecialSummoned(e,sumtype,sump,nocheck,nolimit,pos,targetp,zone)
				and Auxiliary.MainAndExtraZoneCheckBool(nc,mmz&~zone,emz&~zone,e,sumtype,sump,targetp,nocheck,nolimit,pos,...) then
				return true
			end
		end
	end
	return false
end
--condition for effects that make the monster change its current sequence
function Auxiliary.seqmovcon(e,tp,eg,ep,ev,re,r,rp)
	return e:GetHandler():CheckAdjacent()
end
--operation for effects that make the monster change its current sequence
--where the new sequence is choosen during resolution
function Auxiliary.seqmovop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or c:IsControler(1-tp) then return end
	c:MoveAdjacent()
end
--target for effects that make the monster change its current sequence
--where the new sequence is choosen at target time
function Auxiliary.seqmovtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	e:SetLabel(e:GetHandler():SelectAdjacent())
end
--operation for effects that make the monster change its current sequence
--where the new sequence is choosen at target time
function Auxiliary.seqmovtgop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local seq=e:GetLabel()
	if not c:IsRelateToEffect(e) or c:IsControler(1-tp) or not Duel.CheckLocation(tp,LOCATION_MZONE,seq) then return end
	Duel.MoveSequence(c,seq)
end


function Duel.MoveToDeckTop(obj)
	local typ=type(obj)
	if typ=="Group" then
		for c in aux.Next(obj:Filter(Card.IsLocation,nil,LOCATION_DECK)) do
			Duel.MoveSequence(c,SEQ_DECKTOP)
		end
	elseif typ=="Card" then
		if obj:IsLocation(LOCATION_DECK) then
			Duel.MoveSequence(obj,SEQ_DECKTOP)
		end
	else
		error("Parameter 1 should be \\"Card\\" or \\"Group\\"",2)
	end
end

function Duel.MoveToDeckBottom(obj,tp)
	local typ=type(obj)
	if typ=="number" then
		if type(tp)~="number" then
			error("Parameter 2 should be \\"number\\"",2)
		end
		for i=1,obj do
			local mg=Duel.GetDecktopGroup(tp,1)
			Duel.MoveSequence(mg:GetFirst(),SEQ_DECKBOTTOM)
		end
	elseif typ=="Group" then
		for c in aux.Next(obj:Filter(Card.IsLocation,nil,LOCATION_DECK)) do
			Duel.MoveSequence(c,SEQ_DECKBOTTOM)
		end
	elseif typ=="Card" then
		if obj:IsLocation(LOCATION_DECK) then
			Duel.MoveSequence(obj,SEQ_DECKBOTTOM)
		end
	else
		error("Parameter 1 should be \\"Card\\" or \\"Group\\" or \\"number\\"",2)
	end
end

function Duel.GetTargetCards(e)
	local tg=Duel.GetChainInfo(0,CHAININFO_TARGET_CARDS)
	return tg and tg:Filter(Card.IsRelateToEffect,nil,e) or nil
end

--for zone checking (zone is the zone, tp is referencial player)
function Auxiliary.IsZone(c,zone,tp)
	local rzone = c:IsControler(tp) and (1 <<c:GetSequence()) or (1 << (16+c:GetSequence()))
	if c:IsSequence(5,6) then
		rzone = rzone | (c:IsControler(tp) and (1 << (16 + 11 - c:GetSequence())) or (1 << (11 - c:GetSequence())))
	end
	return (rzone & zone) > 0
end

--Helpers to print hints for attribute-related cards such as Cynet Codec
function Auxiliary.BitSplit(v)
	local res={}
	local i=0
	while 2^i<=v do
		local p=2^i
		if v & p~=0 then
			table.insert(res,p)
		end
		i=i+1
	end
	return pairs(res)
end

function Auxiliary.GetAttributeStrings(v)
	local t = {
		[ATTRIBUTE_EARTH] = 1010,
		[ATTRIBUTE_WATER] = 1011,
		[ATTRIBUTE_FIRE] = 1012,
		[ATTRIBUTE_WIND] = 1013,
		[ATTRIBUTE_LIGHT] = 1014,
		[ATTRIBUTE_DARK] = 1015,
		[ATTRIBUTE_DIVINE] = 1016
	}
	local res={}
	local ct=0
	for _,att in Auxiliary.BitSplit(v) do
		if t[att] then
			table.insert(res,t[att])
			ct=ct+1
		end
	end
	return pairs(res)
end

function Auxiliary.GetRaceStrings(v)
	local t = {
		[RACE_WARRIOR] = 1020,
		[RACE_SPELLCASTER] = 1021,
		[RACE_FAIRY] = 1022,
		[RACE_FIEND] = 1023,
		[RACE_ZOMBIE] = 1024,
		[RACE_MACHINE] = 1025,
		[RACE_AQUA] = 1026,
		[RACE_PYRO] = 1027,
		[RACE_ROCK] = 1028,
		[RACE_WINGEDBEAST] = 1029,
		[RACE_PLANT] = 1030,
		[RACE_INSECT] = 1031,
		[RACE_THUNDER] = 1032,
		[RACE_DRAGON] = 1033,
		[RACE_BEAST] = 1034,
		[RACE_BEASTWARRIOR] = 1035,
		[RACE_DINOSAUR] = 1036,
		[RACE_FISH] = 1037,
		[RACE_SEASERPENT] = 1038,
		[RACE_REPTILE] = 1039,
		[RACE_PSYCHIC] = 1040,
		[RACE_DIVINE] = 1041,
		[RACE_CREATORGOD] = 1042,
		[RACE_WYRM] = 1043,
		[RACE_CYBERSE] = 1044,
		[RACE_ILLUSION] = 1045
	}
	local res={}
	local ct=0
	for _,att in Auxiliary.BitSplit(v) do
		if t[att] then
			table.insert(res,t[att])
			ct=ct+1
		end
	end
	return pairs(res)
end

function Auxiliary.GetCoinEffectHintString(coin)
	if coin==COIN_HEADS then
		return 62
	elseif coin==COIN_TAILS then
		return 63
	end
end
function Auxiliary.GetCoinCountFromEv(ev)
	return ev&0xff
end
function Auxiliary.GetCoinHeadsFromEv(ev)
	return (ev>>8)&0xff
end
function Auxiliary.GetCoinTailsFromEv(ev)
	return (ev>>16)&0xff
end
function Auxiliary.GetDiceCountSelfFromEv(ev)
	return ev&0xffff
end
function Auxiliary.GetDiceCountOppoFromEv(ev)
	return (ev>>16)&0xffff
end

--Returns the zones, on the specified player's field, pointed by the specified number of Link markers. Includes Extra Monster Zones.
function Duel.GetZoneWithLinkedCount(count,tp)
	local g = Duel.GetMatchingGroup(Card.IsType,tp,LOCATION_MZONE,LOCATION_MZONE,nil,TYPE_LINK)
	local zones = {}
	local z = {0x1,0x2,0x4,0x8,0x10,0x20,0x40}
	for _,zone in ipairs(z) do
		local ct = 0
		for tc in aux.Next(g) do
			if (zone&tc:GetLinkedZone(tp))~= 0 then
				ct = ct + 1
			end
		end
		zones[zone] = ct
	end
	local rzone = 0
	for i,ct in pairs(zones) do
		if ct >= count then
			rzone = rzone | i
		end
	end
	return rzone
end
--Checks whether a card (c) has an effect that mentions a certain type of counter
--This includes adding, removing, gaining ATK/DEF per counter, etc.
function Card.ListsCounter(c,counter_type)
	if c.counter_list then
		for _,ccounter in ipairs(c.counter_list) do
			if counter_type==ccounter then return true end
		end
	elseif c.counter_place_list then
		--if it places counters, it always lists them
		for _,ccounter in ipairs(c.counter_place_list) do
			if counter_type==ccounter then return true end
		end
	end
	return false
end
--Checks whether a card (c) has an effect that places a certain type of counter
function Card.PlacesCounter(c,counter_type)
	if not c.counter_place_list then return false end
	for _,ccounter in ipairs(c.counter_place_list) do
		if counter_type==ccounter then return true end
	end
	return false
end

--Checks for cards with different properties (to be used with Aux.SelectUnselectGroup)
function Auxiliary.dpcheck(fun)
	return function(sg,e,tp,mg)
		local c1=sg:GetClassCount(fun)
		local c2=#sg
		return c1==c2,c1~=c2
	end
end
--Checks for cards with different names (to be used with Aux.SelectUnselectGroup)
Auxiliary.dncheck=Auxiliary.dpcheck(Card.GetCode)

--Shortcut for functions that also check whether a card is face-up
function Auxiliary.FaceupFilter(f,...)
	local params={...}
	return 	function(target)
				return target:IsFaceup() and f(target,table.unpack(params))
			end
end
--Filter for "If a [filter] monster is Special Summoned to a zone this card points to"
--Includes non-trivial handling of self-destructing Burning Abyss monsters
function Auxiliary.zptgroup(eg,filter,c,tp)
	local fil=eg:Filter(function(cc)return not filter or filter(cc,tp) end,nil)
	return (fil&c:GetLinkedGroup()) + eg:Filter(Auxiliary.zptfilter,nil,c)
end
function Auxiliary.zptgroupcon(eg,filter,c,tp)
	local fil=eg:Filter(function(cc)return not filter or filter(cc,tp) end,nil)
	return #(fil&c:GetLinkedGroup())>0 or eg:IsExists(Auxiliary.zptfilter,1,nil,c)
end
function Auxiliary.zptfilter(c,ec)
	return not c:IsLocation(LOCATION_MZONE) and (ec:GetLinkedZone(c:GetPreviousControler())&(1<<c:GetPreviousSequence()))~=0
end
--Condition for "If a [filter] monster is Special Summoned to a zone this card points to"
--Includes non-trivial handling of self-destructing Burning Abyss monsters
--Passes tp so you can check control
function Auxiliary.zptcon(filter)
	return function(e,tp,eg,ep,ev,re,r,rp)
		return Auxiliary.zptgroupcon(eg,filter,e:GetHandler(),tp)
	end
end
--function to check if all the cards in a group have a common property
function Group.CheckSameProperty(g,f,...)
	local prop=nil
	for tc in aux.Next(g) do
		prop = prop and (prop&f(tc,...)) or f(tc,...)
		if prop==0 then return false,0 end
	end
	return prop~=0, prop
end
local function checkrecbin(c,g,val,f,...)
	local prop=f(c,...)&(~val)
	if prop==0 then return false end
	local i=1
	while i<=prop do
		if prop&i~=0 then
			if #g<2 or g:IsExists(checkrecbin,1,c,g-c,val|i,f,...) then return true end
		end
		i=i<<1
	end
	return false
end
--function to check if every card in a group has at least a different property from the others
--with a function that stores the properties in binary form
function Group.CheckDifferentPropertyBinary(g,f,...)
	if #g<2 then return true end
	return g:IsExists(checkrecbin,1,nil,g,0,f,...)
end
local function checkrec(c,g,t,f,...)
	for _,prop in ipairs({f(c,...)}) do
		if not t[prop] then
			t[prop]=true
			if #g<2 or g:IsExists(checkrec,1,c,g-c,t,f,...) then return true end
			t[prop]=nil
		end
	end
	return false
end
--function to check if every card in a group has at least a different property from the others
--with a function that stores the properties in multiple returns form
function Group.CheckDifferentProperty(g,f,...)
	if #g<2 then return true end
	return g:IsExists(checkrec,1,nil,g,{},f,...)
end
function Auxiliary.PropertyTableFilter(f,...)
	local cachetab={}
	local truthtable={}
	for _,elem in pairs({...}) do
		truthtable[elem]=true
	end
	return function(c,...)
		if not cachetab[c] then
			cachetab[c]={}
			for _,val in pairs({f(c,...)}) do
				if truthtable[val] then
					table.insert(cachetab[c],val)
				end
			end
		end
		return table.unpack(cachetab[c])
	end
end
function Duel.AskEveryone(stringid)
	local count0 = Duel.GetPlayersCount(0)
	local count1 = Duel.GetPlayersCount(1)
	--check if people want to duel
	local stop=not Duel.SelectYesNo(0,stringid)
	if not stop then
		for i=2,count0 do
			Duel.TagSwap(0)
			stop=stop or not Duel.SelectYesNo(0,stringid)
		end
		Duel.TagSwap(0)
	end
	if not stop then
			stop=not Duel.SelectYesNo(1,stringid)
			if not stop then
			for i=2,count1 do
				Duel.TagSwap(1)
				stop=stop or not Duel.SelectYesNo(1,stringid)
			end
			Duel.TagSwap(1)
		end
	end
	return not stop
end

function Duel.AskAny(stringid)
	local count0 = Duel.GetPlayersCount(0)
	local count1 = Duel.GetPlayersCount(1)
	--check if people want to duel
	local ok=Duel.SelectYesNo(0,stringid)
	if not ok then
		for i=2,count0 do
			Duel.TagSwap(0)
			ok=ok or Duel.SelectYesNo(0,stringid)
		end
		Duel.TagSwap(0)
	end
	if not ok then
			ok=Duel.SelectYesNo(1,stringid)
			if not ok then
			for i=2,count1 do
				Duel.TagSwap(1)
				ok=ok or Duel.SelectYesNo(1,stringid)
			end
			Duel.TagSwap(1)
		end
	end
	return ok
end

--Functions to automate consistent start-of-duel activations for Duel Modes like Speed Duel, Sealed Duel
function Auxiliary.EnableExtraRules(c,card,init,...)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetCode(EVENT_ADJUST)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_CANNOT_DISABLE)
	e1:SetOperation(Auxiliary.EnableExtraRulesOperation(card,init,...))
	Duel.RegisterEffect(e1,0)
end
function Auxiliary.EnableExtraRulesOperation(card,init,...)
	local arg = {...}
	return function(e,tp,eg,ep,ev,re,r,rp)
		local c = e:GetOwner()
		local p = c:GetControler()
		Duel.DisableShuffleCheck()
		Duel.SendtoDeck(c,nil,-2,REASON_RULE)
		local ct = Duel.GetMatchingGroupCount(nil,p,LOCATION_HAND+LOCATION_DECK,0,c)
		if (Duel.IsDuelType(DUEL_MODE_SPEED) and ct < 20 or ct < 40) and Duel.SelectYesNo(1-p, aux.Stringid(4014,5)) then
			Duel.Win(1-p,0x55)
		end
		if c:IsPreviousLocation(LOCATION_HAND) then Duel.Draw(p, 1, REASON_RULE) end
		if not card.global_active_check then
			Duel.ConfirmCards(1-p, c)
			if Duel.SelectYesNo(p,aux.Stringid(4014,6)) and Duel.SelectYesNo(1-p,aux.Stringid(4014,6)) then
				Duel.Hint(HINT_CARD,tp,c:GetCode())
				Duel.Hint(HINT_OPSELECTED,tp,aux.Stringid(4014,7))
				Duel.Hint(HINT_OPSELECTED,1-tp,aux.Stringid(4014,7))
				init(c,table.unpack(arg))
			else
				Duel.Hint(HINT_OPSELECTED,tp,aux.Stringid(4014,8))
				Duel.Hint(HINT_OPSELECTED,1-tp,aux.Stringid(4014,8))
			end
			card.global_active_check = true
		end
		e:Reset()
	end
end
--[[
Function to perform "Either add it to the hand or do X"
-card: affected card or group of cards to be moved;
-player: player performing the operation
-check: condition for the secondary action, if not provided the default action is "Send it to the GY";
oper: secondary action;
str: string to be used in the secondary option
]]
function Auxiliary.ToHandOrElse(card,player,check,oper,str,...)
	if card then
		if not check then check=Card.IsAbleToGrave end
		if not oper then oper=aux.thoeSend end
		if not str then str=574 end
		local b1,b2=true,true
		if type(card)=="Group" then
			for ctg in aux.Next(card) do
				if not ctg:IsAbleToHand() then
					b1=false
				end
				if not check(ctg,...) then
					b2=false
				end
			end
		else
			b1=card:IsAbleToHand()
			b2=check(card,...)
		end
		local opt
		if b1 and b2 then
			opt=Duel.SelectOption(player,573,str)
		elseif b1 then
			opt=Duel.SelectOption(player,573)
		else
			opt=Duel.SelectOption(player,str)+1
		end
		if opt==0 then
			local res=Duel.SendtoHand(card,nil,REASON_EFFECT)
			if res>0 then
				local og=Duel.GetOperatedGroup():Filter(Card.IsPreviousLocation,nil,LOCATION_DECK)
				if #og>0 then
					Duel.ConfirmCards(1-player,og)
				end
			end
			return res
		else
			return oper(card,...)
		end
	end
end
function Auxiliary.thoeSend(card)
	return Duel.SendtoGrave(card,REASON_EFFECT)
end

--Helper function to use with cards that normal summon or set a monster
function Duel.SummonOrSet(tp,...)
	local s1=Card.IsSummonable(...)
	local s2=Card.IsMSetable(...)
	if (s1 and s2 and Duel.SelectPosition(tp,(...),POS_FACEUP_ATTACK+POS_FACEDOWN_DEFENSE)==POS_FACEUP_ATTACK) or not s2 then
		Duel.Summon(tp,...)
	else
		Duel.MSet(tp,...)
	end
end
--[[
Function to simplify registering EFFECT_FLAG_CLIENT_HINT to players
-card: card that creates the hintmsg;
-property: additional properties like EFFECT_FLAG_OATH
-tp: the player registering the effect;
-player1,player2: the players to whom the hint is registered
-str: the string called;
-reset: additional resets, other than RESET_PHASE+PHASE_END
]]
function Auxiliary.RegisterClientHint(card,property,tp,player1,player2,str,reset,ct)
	if not card then return end
	property=property or 0
	reset=reset or 0
	local eff=Effect.CreateEffect(card)
	eff:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT|property)
	eff:SetTargetRange(player1,player2)
	if str then
		eff:SetDescription(str)
	else
		eff:SetDescription(aux.Stringid(card:GetOriginalCode(),1))
	end
	eff:SetReset(RESET_PHASE+PHASE_END|reset,ct or 1)
	Duel.RegisterEffect(eff,tp)
	return eff
end
function Auxiliary.FieldSummonProcTg(fun1,fun2)
	return function(e,tp,eg,ep,ev,re,r,rp,chk,c,...)
		if not c then
			return not fun1 or fun1(e,tp)
		end
		return not fun2 or fun2(e,tp,eg,ep,ev,re,r,rp,chk,c,...)
	end
end
function Auxiliary.AddValuesReset(resetfunc)
	if not Auxiliary.ToResetFuncTable then
		Auxiliary.ToResetFuncTable = {resetfunc}
		local ge=Effect.GlobalEffect()
		ge:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
		ge:SetCode(EVENT_TURN_END)
		ge:SetCountLimit(1)
		ge:SetCondition(Auxiliary.ValuesReset)
		Duel.RegisterEffect(ge,0)
	else
		table.insert(Auxiliary.ToResetFuncTable,resetfunc)
	end
end
function Auxiliary.ValuesReset()
	for _,v in pairs(Auxiliary.ToResetFuncTable) do
		v()
	end
	return false
end
function Auxiliary.GlobalCheck(s,func)
	if not s.global_check then
		s.global_check=true
		func()
	end
end
function Auxiliary.HarmonizingMagFilter(c,e,f)
	return f and not f(e,c)
end
function Duel.PlaceFieldSpell(c,tp,target_p)
	if not target_p then target_p=tp end
	local fc=Duel.GetFieldCard(target_p,LOCATION_FZONE,0)
	if Duel.IsDuelType(DUEL_1_FIELD) then
		if fc then Duel.Destroy(fc,REASON_RULE) end
	else
		if fc and Duel.SendtoGrave(fc,REASON_RULE)==0 then
			Duel.SendtoGrave(c,REASON_RULE)
			return false
		end
	end
	Duel.BreakEffect()
	local res=Duel.MoveToField(c,tp,target_p,LOCATION_FZONE,POS_FACEUP,true)
	if res and Duel.IsDuelType(DUEL_1_FIELD) then
		fc=Duel.GetFieldCard(1-target_p,LOCATION_FZONE,0)
		if fc and Duel.Destroy(fc,REASON_RULE)==0 then
			Duel.SendtoGrave(c,REASON_RULE)
			return false
		end
	end
	return res
end
function Duel.ActivateFieldSpell(c,e,tp,eg,ep,ev,re,r,rp,target_p)
	if not target_p then target_p=tp end
	if c and Duel.PlaceFieldSpell(c,tp,target_p) then
		local te=c:GetActivateEffect()
		te:UseCountLimit(tp,1,true)
		local tep=c:GetControler()
		local cost=te:GetCost()
		if cost then cost(te,tep,eg,ep,ev,re,r,rp,1) end
		Duel.RaiseEvent(c,4179255,te,0,tp,target_p,Duel.GetCurrentChain())
		return true
	end
	return false
end

function Duel.GoatConfirm(tp,loc)
	local dg,hg=Duel.GetFieldGroup(tp,loc&(LOCATION_HAND|LOCATION_DECK),0):Split(Card.IsLocation,nil,LOCATION_DECK)
	Duel.ConfirmCards(tp,dg)
	Duel.ConfirmCards(1-tp,hg)
	if #hg>0 then
		Duel.ShuffleHand(tp)
	end
	if #dg>0 then
		Duel.ShuffleDeck(tp)
	end
end

function Auxiliary.ChangeBattleDamage(player,value)
	return function(e,damp)
				if player==0 then
					if e:GetOwnerPlayer()==damp then
						return value
					else
						return -1
					end
				elseif player==1 then
					if e:GetOwnerPlayer()==1-damp then
						return value
					else
						return -1
					end
				end
		end
end
--Helper function to choose 1 among possible effects
--In input it takes tables of the form of {condition,stringid}
--and makes the player choose among the strings whose conditions are met
--it returns the index of the choosen element starting from 1, nil if none was selected
function Duel.SelectEffect(tp,...)
	local eff,sel={},{}
	for i,val in ipairs({...}) do
		if val[1] then
			table.insert(eff,val[2])
			table.insert(sel,i)
		end
	end
	if #eff==0 then return nil end
	return sel[Duel.SelectOption(tp,table.unpack(eff))+1]
end

--Makes the player call a coin and then toss a coin
--returns true if the player guessed right, false if he didn't
function Duel.CallCoin(tp)
	return Duel.AnnounceCoin(tp)==Duel.TossCoin(tp,1)
end

--Return the number of COIN_HEADS among the passed values
function Duel.CountHeads(result,...)
	if not ... then return (result==COIN_HEADS and 1 or 0) end
	return (result==COIN_HEADS and 1 or 0) + Duel.CountHeads(...)
end

--Return the number of COIN_TAILS among the passed values
function Duel.CountTails(result,...)
	if not ... then return (result==COIN_TAILS and 1 or 0) end
	return (result==COIN_TAILS and 1 or 0) + Duel.CountTails(...)
end

function Duel.CheckPendulumZones(player)
	return Duel.CheckLocation(player,LOCATION_PZONE,0) or Duel.CheckLocation(player,LOCATION_PZONE,1)
end

--[[
Returns the zone values (bitfield mask) of the Main Monster Zones on the field of "target_player"
that are pointed to by any Link Cards, which match the "by_filter" function/filter, in the locations "player_location"
and "oppo_location", from the perspective of "player".

- The first parameter, "player", is mandatory, all other parameters are optional, to use the default value of a parameter just pass it as nil.
- The filter by default checks that the card is face-up and is a Link Card, any additional check (e.g. archetype) is added onto that.
- Both locations default to LOCATION_MZONE if not provided since most cards care about zones that any Link Monster points to, if you want to
include Link Spells then use LOCATION_ONFIELD, or LOCATION_SZONE to exclude Link Monsters and check for Link Spells only.
- The second location defaults to the first one if not provided, if you want to not count a side of the field then you need to specifically pass 0 for that location.
- "target_player" defaults to "player" if not provided.
- Any additional parameters that "by_filter" might need can be passed to this function as "..." after "target_player".
--]]
local function link_card_filter(c,f,...)
	return c:IsFaceup() and c:IsType(TYPE_LINK) and (not f or f(c,...))
end
function Auxiliary.GetMMZonesPointedTo(player,by_filter,player_location,oppo_location,target_player,...)
	local loc1=player_location==nil and LOCATION_MZONE or player_location
	local loc2=oppo_location==nil and loc1 or oppo_location
	target_player=target_player==nil and player or target_player
	return Duel.GetMatchingGroup(link_card_filter,player,loc1,loc2,nil,by_filter,...):GetLinkedZone(target_player)&ZONES_MMZ
end

--[[
	Performs an operation to a card(s) each time a given phase is entered.
	Returns the effect that would perform the operation, or nil if no card/group or an empty group is passed.

		Card|Group card_or_group: the cards that will be affected
		int phase: the phase when \`oper\` will be applied to the banished cards
		int flag: a unique integer to be registered as a flag on the affected cards
		Effect e: the effect performing the banishment
		int tp: the player performing the banishment, and will later perform \`oper\`
		function oper: a function with the signature (ag,e,tp,eg,ep,ev,re,r,rp)
			where \`ag\` is the group of affected cards
		function|nil cond: an additional condition function with the signature (ag,e,tp,eg,ep,ev,re,r,rp).
			\`ag\` is already checked if it's not empty.
		int|nil reset: the reset value. If not passed, the reset will be \`RESET_PHASE+phase\`.
		int|nil reset_count: how many times the reset value must happen.
			If not passed, the count will be 1.
		int|nil hint: a string to show on the affected cards
		int|nil effect_desc: a string to be used as the description of the delayed effect (useful when the same effect registers multiple different delayed effects)
--]]
local delayed_operation_id=0
function Auxiliary.DelayedOperation(card_or_group,phase,flag,e,tp,oper,cond,reset,reset_count,hint,effect_desc)
	local g=(type(card_or_group)=="Group" and card_or_group or Group.FromCards(card_or_group))
	if #g==0 then return end

	reset=reset or (RESET_PHASE|phase)
	reset_count=reset_count or 1

	delayed_operation_id=delayed_operation_id+1
	local fid=delayed_operation_id

	local function agfilter(c,lbl) return c:GetFlagEffectLabel(flag)==lbl end
	local function get_affected_group(e) return e:GetLabelObject():Filter(agfilter,nil,e:GetLabel()) end

	--Apply operation
	local c=e:GetHandler()
	local e1=Effect.CreateEffect(c)
	if effect_desc then e1:SetDescription(effect_desc) end
	e1:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_CONTINUOUS)
	e1:SetProperty(EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetCode(EVENT_PHASE|phase)
	e1:SetReset(reset,reset_count)
	e1:SetCountLimit(1)
	e1:SetLabel(fid)
	e1:SetLabelObject(g)
	e1:SetCondition(function(e,...)
		local ag=get_affected_group(e)
		return #ag>0 and (not cond or cond(ag,e,...))
	end)
	e1:SetOperation(function(e,...)
		if oper then oper(get_affected_group(e),e,...) end
	end)
	Duel.RegisterEffect(e1,tp)

	--Flag cards
	local flagprop=hint and EFFECT_FLAG_CLIENT_HINT or 0
	local function flagcond() return not e1:IsDeleted() end
	for tc in g:Iter() do
		tc:RegisterFlagEffect(flag,RESET_EVENT+RESETS_STANDARD,flagprop,1,fid,hint):SetCondition(flagcond)
	end

	return e1
end

--[[
	Banishes card(s) and performs an operation to them in a given phase (usually return them to their current location).
	Returns the effect that would perform the operation if a card is successfully banished, otherwise returns nil.

		Card|Group card_or_group: the cards to banish
		int|nil pos: the cards' position when banished. \`nil\` will use their current position
		int reason: the reason for banishing
		int phase: the phase when \`oper\` will be applied to the banished cards
		int flag: a unique integer to be registered as a flag on the affected cards
		Effect e: the effect performing the banishment
		int tp: the player performing the banishment, and will later perform \`oper\`
		function oper: a function with the signature (rg,e,tp,eg,ep,ev,re,r,rp)
			where \`rg\` is the group of cards that can be returned
		function|nil cond: an additional condition function with the signature (rg,e,tp,eg,ep,ev,re,r,rp).
			\`rg\` is already checked if it's not empty
		int|nil reset: the reset value. If not passed, the reset will be \`RESET_PHASE+phase\`.
		int|nil reset_count: how many times the reset value must happen.
			If not passed, the count will be 1.
		int|nil hint: a string to show on the affected cards
		int|nil effect_desc: a string to be used as the description of the delayed effect (useful when the same effect registers multiple different delayed effects)
--]]
function Auxiliary.RemoveUntil(card_or_group,pos,reason,phase,flag,e,tp,oper,cond,reset,reset_count,hint,effect_desc)
	local g=(type(card_or_group)=="Group" and card_or_group or Group.FromCards(card_or_group))
	if #g>0 and Duel.Remove(g,pos,reason|REASON_TEMPORARY)>0 and #g:Match(Card.IsLocation,nil,LOCATION_REMOVED)>0 then
		local re=aux.DelayedOperation(g,phase,flag,e,tp,oper,cond,reset,reset_count,hint,effect_desc)
		g:ForEach(Card.SetReasonEffect,re)
		return re
	end
end

local function select_field_return_cards(p,g)
	if #g==0 then return end
	local ft=Duel.GetLocationCount(p,LOCATION_MZONE)
	if ft>0 and #g>ft then
		Duel.Hint(HINT_SELECTMSG,p,HINTMSG_TOFIELD)
		local tg=g:Select(p,ft,ft,nil)
		for tc in tg:Iter() do
			Duel.ReturnToField(tc)
		end
		g:Sub(tg)
	end
	for tc in g:Iter() do
		Duel.ReturnToField(tc)
	end
end

--[[
	An operation function to be used with \`aux.RemoveUntil\`.
	Will return the banished cards to the monster zone, starting with the turn player.
	Makes each player select cards to return if they have fewer available zones than returnable cards.
--]]
function Auxiliary.DefaultFieldReturnOp(rg)
	if #rg==0 then return end
	local turn_p=Duel.GetTurnPlayer()
	local g0,g1=rg:Split(Card.IsPreviousControler,nil,turn_p)
	select_field_return_cards(turn_p,g0)
	select_field_return_cards(1-turn_p,g1)
end

function Auxiliary.LimitParams(f,n)
	n=n or 1
	return function(...)
		local to_unpack=math.min(n, select('#',...))
		return f(table.unpack({...},1,to_unpack))
	end
end

function Auxiliary.popcount(value)
	local count=0
	while value>0 do
		value=value&(value-1)
		count=count+1
	end
	return count
end


Duel.LoadScript("debug_utility.lua")
Duel.LoadScript("chain.lua")
Duel.LoadScript("cards_specific_functions.lua")
Duel.LoadScript("proc_fusion.lua")
Duel.LoadScript("proc_fusion_spell.lua")
Duel.LoadScript("proc_ritual.lua")
Duel.LoadScript("proc_synchro.lua")
Duel.LoadScript("proc_union.lua")
Duel.LoadScript("proc_xyz.lua")
Duel.LoadScript("proc_pendulum.lua")
Duel.LoadScript("proc_link.lua")
Duel.LoadScript("proc_equip.lua")
Duel.LoadScript("proc_persistent.lua")
Duel.LoadScript("proc_workaround.lua")
Duel.LoadScript("proc_normal.lua")
Duel.LoadScript("proc_skill.lua")
Duel.LoadScript("proc_rush.lua")
Duel.LoadScript("proc_maximum.lua")
Duel.LoadScript("proc_gemini.lua")
Duel.LoadScript("proc_spirit.lua")
Duel.LoadScript("proc_unofficial.lua")
Duel.LoadScript("deprecated_functions.lua")
`,an=`--스카이블루 • BS
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 일반/특수 소환 성공: 덱에서 BS 카드 1장 서치
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetTarget(s.thtg)
	e1:SetOperation(s.thop)
	c:RegisterEffect(e1)
	local e1b=e1:Clone()
	e1b:SetCode(EVENT_SPSUMMON_SUCCESS)
	c:RegisterEffect(e1b)
	--② 메인 페이즈, 패 1장 버리고: 덱에서 BS 의식 몬스터 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCost(s.rtcost)
	e2:SetTarget(s.rttg)
	e2:SetOperation(s.rtop)
	c:RegisterEffect(e2)
	--③ 필드에서 묘지로: 묘지의 BS 몬스터 수비 표시 특수 소환, 엔드 페이즈에 파괴
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e3:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e3:SetProperty(EFFECT_FLAG_DELAY+EFFECT_FLAG_CARD_TARGET)
	e3:SetCode(EVENT_TO_GRAVE)
	e3:SetCountLimit(1,{id,2})
	e3:SetCondition(function(e) return e:GetHandler():IsPreviousLocation(LOCATION_ONFIELD) end)
	e3:SetTarget(s.sptg)
	e3:SetOperation(s.spop)
	c:RegisterEffect(e3)
end
function s.thfilter(c) return c:IsSetCard(SET_BS) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
function s.rtcost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Orika.CostDiscardCheck(tp) end
	Orika.CostDiscard(tp)
end
function s.rtfilter(c) return c:IsSetCard(SET_BS) and c:IsType(TYPE_RITUAL) and c:IsMonster() and c:IsAbleToHand() end
function s.rttg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.rtfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.rtop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.rtfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_BS) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsLocation(LOCATION_GRAVE) and chkc:IsControler(tp) and s.spfilter(chkc,e,tp) end
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingTarget(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectTarget(tp,s.spfilter,tp,LOCATION_GRAVE,0,1,1,nil,e,tp)
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,g,1,0,0)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) and Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP_DEFENSE)>0 then
		Orika.DestroyAtEnd(e:GetHandler(),tc,tp)
	end
end
`,cn=`--플라워캣 • BS
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	Pendulum.AddProcedure(c)
	--펜듈럼 ①: 이 카드를 파괴하고 덱에서 "코어" 카드 서치
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetCategory(CATEGORY_DESTROY+CATEGORY_TOHAND+CATEGORY_SEARCH)
	p1:SetType(EFFECT_TYPE_IGNITION)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetTarget(s.pthtg)
	p1:SetOperation(s.pthop)
	c:RegisterEffect(p1)
	--① 소환 성공: 패에서 BS 몬스터 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,1))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,1})
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	local e1b=e1:Clone()
	e1b:SetCode(EVENT_SPSUMMON_SUCCESS)
	c:RegisterEffect(e1b)
	--② 필드에서 파괴: 덱에서 BS 마법 카드 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,2))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_DESTROYED)
	e2:SetCountLimit(1,{id,2})
	e2:SetCondition(function(e) return e:GetHandler():IsPreviousLocation(LOCATION_ONFIELD) end)
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.corefilter(c) return c:IsSetCard(SET_CORE) and c:IsAbleToHand() end
function s.pthtg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDestructable() and Duel.IsExistingMatchingCard(s.corefilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,c,1,0,0)
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.pthop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if c:IsRelateToEffect(e) and Duel.Destroy(c,REASON_EFFECT)>0 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local g=Duel.SelectMatchingCard(tp,s.corefilter,tp,LOCATION_DECK,0,1,1,nil)
		if #g>0 then
			Duel.SendtoHand(g,nil,REASON_EFFECT)
			Duel.ConfirmCards(1-tp,g)
		end
	end
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_BS) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_HAND,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_HAND)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,s.spfilter,tp,LOCATION_HAND,0,1,1,nil,e,tp)
	if #g>0 then Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP) end
end
function s.thfilter(c) return c:IsSetCard(SET_BS) and c:IsSpell() and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,on=`--BS 라우트
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 필드에 몬스터가 없거나 BS 몬스터만 있으면 패에서 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,{id,0},EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(s.spcon)
	c:RegisterEffect(e1)
	--② 덱에서 원래 공격력 = 원래 수비력인 몬스터 서치, 패 1장 제외
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH+CATEGORY_REMOVE)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.notbs(c) return c:IsFacedown() or not c:IsSetCard(SET_BS) end
function s.spcon(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and not Duel.IsExistingMatchingCard(s.notbs,tp,LOCATION_MZONE,0,1,nil)
end
function s.thfilter(c)
	return c:IsMonster() and not c:IsType(TYPE_LINK) and c:GetBaseAttack()==c:GetBaseDefense() and c:IsAbleToHand()
end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
	Duel.SetOperationInfo(0,CATEGORY_REMOVE,nil,1,tp,LOCATION_HAND)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 and Duel.SendtoHand(g,nil,REASON_EFFECT)>0 then
		Duel.ConfirmCards(1-tp,g)
		Duel.ShuffleHand(tp)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
		local rg=Duel.SelectMatchingCard(tp,Card.IsAbleToRemove,tp,LOCATION_HAND,0,1,1,nil)
		if #rg>0 then Duel.Remove(rg,POS_FACEUP,REASON_EFFECT) end
	end
end
`,ln=`--스카이블루 • BC(바이오코어)
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Pendulum.AddProcedure(c)
	c:AddMustBeRitualSummoned()
	--펜듈럼 ①: 이 카드를 패로 되돌리고 덱 또는 묘지에서 "코어" 몬스터 특수 소환 (효과 무효)
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetCategory(CATEGORY_TOHAND+CATEGORY_SPECIAL_SUMMON)
	p1:SetType(EFFECT_TYPE_IGNITION)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetTarget(s.psptg)
	p1:SetOperation(s.pspop)
	c:RegisterEffect(p1)
	--① 상대가 발동한 효과를 받지 않음
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCode(EFFECT_IMMUNE_EFFECT)
	e1:SetValue(function(e,te) return te:IsActivated() and te:GetOwnerPlayer()~=e:GetHandlerPlayer() end)
	c:RegisterEffect(e1)
	--① 상대가 발동한 효과로 릴리스할 수 없음
	local e1b=Effect.CreateEffect(c)
	e1b:SetType(EFFECT_TYPE_SINGLE)
	e1b:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e1b:SetRange(LOCATION_MZONE)
	e1b:SetCode(EFFECT_UNRELEASABLE_EFFECT)
	e1b:SetValue(function(e,re) return re and re:IsActivated() and re:GetOwnerPlayer()~=e:GetHandlerPlayer() end)
	c:RegisterEffect(e1b)
	--② 의식 소환 성공: 묘지의 "코어" 몬스터 3장까지 장착
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_EQUIP+CATEGORY_LEAVE_GRAVE)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_SPSUMMON_SUCCESS)
	e2:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_RITUAL) end)
	e2:SetTarget(s.eqtg)
	e2:SetOperation(s.eqop)
	c:RegisterEffect(e2)
	--③ 1턴에 2번: 상대 효과 발동 무효, 그 몬스터를 장착하고 "바이오 코어 A"로 취급
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_NEGATE+CATEGORY_EQUIP)
	e3:SetType(EFFECT_TYPE_QUICK_O)
	e3:SetCode(EVENT_CHAINING)
	e3:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCountLimit(2,{id,2})
	e3:SetCondition(s.negcon)
	e3:SetTarget(s.negtg)
	e3:SetOperation(s.negop)
	c:RegisterEffect(e3)
	--③ 이 카드가 필드를 벗어나면 ③으로 장착한 카드는 묘지로
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
	e4:SetCode(EVENT_LEAVE_FIELD_P)
	e4:SetOperation(function(e)
		local g=e:GetHandler():GetEquipGroup():Filter(function(x) return x:GetFlagEffect(id)>0 end,nil)
		g:KeepAlive()
		e:SetLabelObject(g)
	end)
	c:RegisterEffect(e4)
	local e5=Effect.CreateEffect(c)
	e5:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
	e5:SetCode(EVENT_LEAVE_FIELD)
	e5:SetLabelObject(e4)
	e5:SetOperation(function(e)
		local g=e:GetLabelObject():GetLabelObject()
		if g then
			local sg=g:Filter(Card.IsLocation,nil,LOCATION_SZONE)
			if #sg>0 then Duel.SendtoGrave(sg,REASON_EFFECT) end
			g:DeleteGroup()
			e:GetLabelObject():SetLabelObject(nil)
		end
	end)
	c:RegisterEffect(e5)
end
function s.corespfilter(c,e,tp) return c:IsSetCard(SET_CORE) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.psptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToHand() and Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and Duel.IsExistingMatchingCard(s.corespfilter,tp,LOCATION_DECK+LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,c,1,0,0)
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_DECK+LOCATION_GRAVE)
end
function s.pspop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or Duel.SendtoHand(c,nil,REASON_EFFECT)==0 or not c:IsLocation(LOCATION_HAND) then return end
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.corespfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,1,nil,e,tp):GetFirst()
	if tc and Duel.SpecialSummonStep(tc,0,tp,tp,false,false,POS_FACEUP) then
		Orika.NegateCard(c,tc,RESET_EVENT+RESETS_STANDARD)
	end
	Duel.SpecialSummonComplete()
end
function s.eqfilter(c) return c:IsSetCard(SET_CORE) and c:IsMonster() and not c:IsForbidden() end
function s.eqtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_SZONE)>0 and Duel.IsExistingMatchingCard(s.eqfilter,tp,LOCATION_GRAVE,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_EQUIP,nil,1,tp,LOCATION_GRAVE)
end
function s.eqop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local ft=math.min(3,(Duel.GetLocationCount(tp,LOCATION_SZONE)))
	if ft<=0 or not c:IsRelateToEffect(e) or c:IsFacedown() then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_EQUIP)
	local g=Duel.SelectMatchingCard(tp,s.eqfilter,tp,LOCATION_GRAVE,0,1,ft,nil)
	for tc in g:Iter() do Orika.EquipMonster(c,tp,tc,c,nil,true) end
	Duel.EquipComplete()
end
function s.negcon(e,tp,eg,ep,ev,re,r,rp)
	return rp==1-tp and not e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) and Duel.IsChainNegatable(ev)
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not Duel.NegateActivation(ev) then return end
	local rc=re:GetHandler()
	if rc and rc:IsLocation(LOCATION_MZONE) and rc:IsFaceup() and rc~=c
		and c:IsRelateToEffect(e) and c:IsFaceup() and c:IsLocation(LOCATION_MZONE)
		and Duel.GetLocationCount(tp,LOCATION_SZONE)>0 then
		Duel.BreakEffect()
		if Orika.EquipMonster(c,tp,rc,c,id) then
			local e1=Effect.CreateEffect(c)
			e1:SetType(EFFECT_TYPE_SINGLE)
			e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE)
			e1:SetCode(EFFECT_CHANGE_CODE)
			e1:SetValue(CARD_BIOCORE_A)
			e1:SetReset(RESET_EVENT+RESETS_STANDARD)
			rc:RegisterEffect(e1)
		end
	end
end
`,sn=`--BS 벨
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Synchro.AddProcedure(c,nil,1,1,Synchro.NonTuner(nil),1,99)
	--① 싱크로 소환 성공: 덱에서 BS 또는 "코어" 몬스터 서치
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_SYNCHRO) end)
	e1:SetTarget(s.thtg)
	e1:SetOperation(s.thop)
	c:RegisterEffect(e1)
	--② 의식 소환의 소재로 묘지로: 이 카드를 수비 표시로 특수 소환
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_TO_GRAVE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e) local h=e:GetHandler() return h:IsReason(REASON_RITUAL) and h:IsReason(REASON_MATERIAL) end)
	e2:SetTarget(s.sptg)
	e2:SetOperation(s.spop)
	c:RegisterEffect(e2)
	--③ 자신 필드의 BS 카드는 효과로 파괴되지 않음
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_INDESTRUCTABLE_EFFECT)
	e3:SetRange(LOCATION_MZONE)
	e3:SetTargetRange(LOCATION_ONFIELD,0)
	e3:SetTarget(function(e,tc) return tc:IsSetCard(SET_BS) end)
	e3:SetValue(1)
	c:RegisterEffect(e3)
end
function s.thfilter(c) return (c:IsSetCard(SET_BS) or c:IsSetCard(SET_CORE)) and c:IsMonster() and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,0,0)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if c:IsRelateToEffect(e) then Duel.SpecialSummon(c,0,tp,tp,false,false,POS_FACEUP_DEFENSE) end
end
`,En=`--바이오 코어 ADH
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
`,un=`--바이오 코어 A
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 자신 필드에 다른 "코어" 몬스터가 없으면 패에서 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,{id,0},EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(s.spcon)
	c:RegisterEffect(e1)
	--② 소환 성공: 덱에서 "코어" 또는 BS 몬스터 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_SUMMON_SUCCESS)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
	local e2b=e2:Clone()
	e2b:SetCode(EVENT_SPSUMMON_SUCCESS)
	c:RegisterEffect(e2b)
	--③ 싱크로 소재로 묘지로: 카드명이 다른 "코어" 몬스터 3장까지 소생 (효과 무효, 소재 불가)
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e3:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e3:SetProperty(EFFECT_FLAG_DELAY)
	e3:SetCode(EVENT_BE_MATERIAL)
	e3:SetCountLimit(1,{id,2})
	e3:SetCondition(function(e,tp,eg,ep,ev,re,r) return e:GetHandler():IsLocation(LOCATION_GRAVE) and r==REASON_SYNCHRO end)
	e3:SetTarget(s.sptg)
	e3:SetOperation(s.spop)
	c:RegisterEffect(e3)
	--④ 장착 중: 이 카드를 특수 소환하고 상대 몬스터 1장의 공격력을 0
	Orika.AddEquippedSummon(c,aux.Stringid(id,3),CATEGORY_ATKCHANGE,{id,3},function(e,tp,h)
		local g=Duel.GetMatchingGroup(Card.IsFaceup,tp,0,LOCATION_MZONE,nil)
		if #g==0 then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATKDEF)
		local tc=g:Select(tp,1,1,nil):GetFirst()
		Duel.HintSelection(tc)
		local e1=Effect.CreateEffect(h)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_SET_ATTACK_FINAL)
		e1:SetValue(0)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
	end)
end
function s.otherfilter(c) return c:IsFaceup() and c:IsSetCard(SET_CORE) end
function s.spcon(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and not Duel.IsExistingMatchingCard(s.otherfilter,tp,LOCATION_MZONE,0,1,nil)
end
function s.thfilter(c) return (c:IsSetCard(SET_CORE) or c:IsSetCard(SET_BS)) and c:IsMonster() and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_CORE) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local ft=math.min(3,(Duel.GetLocationCount(tp,LOCATION_MZONE)))
	if ft<=0 then return end
	if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then ft=1 end
	local g=Duel.GetMatchingGroup(aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE,0,nil,e,tp)
	if #g==0 then return end
	local sg=aux.SelectUnselectGroup(g,e,tp,1,ft,aux.dncheck,1,tp,HINTMSG_SPSUMMON)
	local c=e:GetHandler()
	for tc in sg:Iter() do
		if Duel.SpecialSummonStep(tc,0,tp,tp,false,false,POS_FACEUP_DEFENSE) then
			Orika.NegateCard(c,tc,RESET_EVENT+RESETS_STANDARD)
			for _,code in ipairs({EFFECT_CANNOT_BE_SYNCHRO_MATERIAL,EFFECT_CANNOT_BE_XYZ_MATERIAL,EFFECT_CANNOT_BE_LINK_MATERIAL,EFFECT_UNRELEASABLE_SUM}) do
				local e1=Effect.CreateEffect(c)
				e1:SetDescription(aux.Stringid(id,4))
				e1:SetType(EFFECT_TYPE_SINGLE)
				e1:SetProperty(EFFECT_FLAG_CANNOT_DISABLE+EFFECT_FLAG_CLIENT_HINT)
				e1:SetCode(code)
				e1:SetValue(1)
				e1:SetReset(RESET_EVENT+RESETS_STANDARD)
				tc:RegisterEffect(e1)
			end
		end
	end
	Duel.SpecialSummonComplete()
end
`,fn=`--바이오 코어 D
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 자신 몬스터 수비력 +1000, 상대 몬스터 수비력 -1000
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_UPDATE_DEFENSE)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(LOCATION_MZONE,0)
	e1:SetValue(1000)
	c:RegisterEffect(e1)
	local e1b=e1:Clone()
	e1b:SetTargetRange(0,LOCATION_MZONE)
	e1b:SetValue(-1000)
	c:RegisterEffect(e1b)
	--② 이 카드를 릴리스: 덱에서 "코어" 몬스터 특수 소환, 관통
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,0))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,0})
	e2:SetCost(s.spcost)
	e2:SetTarget(s.sptg)
	e2:SetOperation(s.spop)
	c:RegisterEffect(e2)
	--③ 장착 중: 이 카드를 특수 소환하고 상대 몬스터 1장의 수비력을 0
	Orika.AddEquippedSummon(c,aux.Stringid(id,1),CATEGORY_DEFCHANGE,{id,1},function(e,tp,h)
		local g=Duel.GetMatchingGroup(function(x) return x:IsFaceup() and x:HasDefense() end,tp,0,LOCATION_MZONE,nil)
		if #g==0 then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATKDEF)
		local tc=g:Select(tp,1,1,nil):GetFirst()
		Duel.HintSelection(tc)
		local e1=Effect.CreateEffect(h)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_SET_DEFENSE_FINAL)
		e1:SetValue(0)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
	end)
end
function s.spcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return true end
	Duel.Release(c,REASON_COST)
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_CORE) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetMZoneCount(tp,e:GetHandler())>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_DECK,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_DECK)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,s.spfilter,tp,LOCATION_DECK,0,1,1,nil,e,tp):GetFirst()
	if tc and Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP)>0 then
		local e1=Effect.CreateEffect(e:GetHandler())
		e1:SetDescription(aux.Stringid(id,2))
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetProperty(EFFECT_FLAG_CLIENT_HINT)
		e1:SetCode(EFFECT_PIERCE)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
	end
end
`,_n=`--바이오 코어 H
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
`,dn=`--BS 플래닝
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 자신 필드의 카드 1장을 파괴하고 발동: 1장 드로우
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DRAW)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetCost(s.cost)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
	--② 묘지의 이 카드를 제외: 덱에서 "BS 플래닝" 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_GRAVE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCost(Orika.BanishSelfCost)
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.IsExistingMatchingCard(nil,tp,LOCATION_ONFIELD,0,1,c) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,nil,tp,LOCATION_ONFIELD,0,1,1,c)
	Duel.Destroy(g,REASON_COST)
end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsPlayerCanDraw(tp,1) end
	Duel.SetTargetPlayer(tp)
	Duel.SetTargetParam(1)
	Duel.SetOperationInfo(0,CATEGORY_DRAW,nil,0,tp,1)
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local p,d=Duel.GetChainInfo(0,CHAININFO_TARGET_PLAYER,CHAININFO_TARGET_PARAM)
	Duel.Draw(p,d,REASON_EFFECT)
end
function s.thfilter(c) return c:IsCode(id) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,Tn=`--BS 익스플로젼
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 덱에서 BS 카드 1장을 묘지로 보내고 발동: LP 차이만큼 상대에게 데미지
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DAMAGE)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetCost(s.cost)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.cfilter(c) return c:IsSetCard(SET_BS) end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.cfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_TOGRAVE)
	local g=Duel.SelectMatchingCard(tp,s.cfilter,tp,LOCATION_DECK,0,1,1,nil)
	Duel.SendtoGrave(g,REASON_COST)
end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	local d=math.abs(Duel.GetLP(tp)-Duel.GetLP(1-tp))
	if chk==0 then return true end
	Duel.SetTargetPlayer(1-tp)
	Duel.SetOperationInfo(0,CATEGORY_DAMAGE,nil,0,1-tp,d)
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local p=Duel.GetChainInfo(0,CHAININFO_TARGET_PLAYER)
	local d=math.abs(Duel.GetLP(tp)-Duel.GetLP(1-tp))
	if d>0 then Duel.Damage(p,d,REASON_EFFECT) end
end
`,Cn=`--스카이블루 · DH
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 소환 성공: DH 카드 서치, 패 1장 덱으로. 발동 후 DH 몬스터만 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH+CATEGORY_TODECK)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetTarget(s.thtg)
	e1:SetOperation(s.thop)
	c:RegisterEffect(e1)
	local e1b=e1:Clone()
	e1b:SetCode(EVENT_SPSUMMON_SUCCESS)
	c:RegisterEffect(e1b)
	--② 패/필드에서 파괴: 덱/묘지에서 "플라워캣 · DH" 패에
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_DESTROYED)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e) return e:GetHandler():IsPreviousLocation(LOCATION_HAND+LOCATION_ONFIELD) end)
	e2:SetTarget(s.cattg)
	e2:SetOperation(s.catop)
	c:RegisterEffect(e2)
end
function s.thfilter(c) return c:IsSetCard(SET_DH) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
	Duel.SetOperationInfo(0,CATEGORY_TODECK,nil,1,tp,LOCATION_HAND)
	--이 효과의 발동 후, 턴 종료시까지 DH 몬스터밖에 특수 소환할 수 없다
	local e1=Effect.CreateEffect(e:GetHandler())
	e1:SetDescription(aux.Stringid(id,2))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET+EFFECT_FLAG_CLIENT_HINT)
	e1:SetCode(EFFECT_CANNOT_SPECIAL_SUMMON)
	e1:SetTargetRange(1,0)
	e1:SetTarget(function(_,sc) return not sc:IsSetCard(SET_DH) end)
	e1:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e1,tp)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g==0 or Duel.SendtoHand(g,nil,REASON_EFFECT)==0 then return end
	Duel.ConfirmCards(1-tp,g)
	Duel.ShuffleHand(tp)
	Duel.BreakEffect()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_TODECK)
	local dg=Duel.SelectMatchingCard(tp,Card.IsAbleToDeck,tp,LOCATION_HAND,0,1,1,nil)
	if #dg>0 then Duel.SendtoDeck(dg,nil,SEQ_DECKSHUFFLE,REASON_EFFECT) end
end
function s.catfilter(c) return c:IsCode(CARD_FLOWERCAT_DH) and c:IsAbleToHand() end
function s.cattg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.catfilter,tp,LOCATION_DECK+LOCATION_GRAVE,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK+LOCATION_GRAVE)
end
function s.catop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.catfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,pn=`--플라워캣 · DH
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 필드/묘지에 "스카이블루 · DH"가 있으면 패에서 수비 표시 특수 소환, 그 후 선택 적용
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_DESTROY)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,{id,0})
	e1:SetCondition(s.spcon)
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	--② 자신 필드의 DH 몬스터는 전투로 파괴되지 않음
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_INDESTRUCTABLE_BATTLE)
	e2:SetRange(LOCATION_MZONE)
	e2:SetTargetRange(LOCATION_MZONE,0)
	e2:SetTarget(function(e,tc) return tc:IsSetCard(SET_DH) end)
	e2:SetValue(1)
	c:RegisterEffect(e2)
end
function s.skyfilter(c) return c:IsCode(CARD_SKYBLUE_DH) and (c:IsLocation(LOCATION_GRAVE) or c:IsFaceup()) end
function s.spcon(e,tp)
	return Duel.IsExistingMatchingCard(s.skyfilter,tp,LOCATION_ONFIELD+LOCATION_GRAVE,LOCATION_ONFIELD+LOCATION_GRAVE,1,nil)
end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,0,0)
end
function s.setfilter(c) return c:IsSetCard(SET_DH) and c:IsSpellTrap() and c:IsSSetable() end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or Duel.SpecialSummon(c,0,tp,tp,false,false,POS_FACEUP_DEFENSE)==0 then return end
	local b1=Duel.IsExistingMatchingCard(nil,tp,0,LOCATION_ONFIELD,1,nil)
	local b2=Duel.GetLocationCount(tp,LOCATION_SZONE)>0 and Duel.IsExistingMatchingCard(aux.NecroValleyFilter(s.setfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,nil)
	if not (b1 or b2) or not Duel.SelectYesNo(tp,aux.Stringid(id,3)) then return end
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,1)},{b2,aux.Stringid(id,2)})
	Duel.BreakEffect()
	if op==1 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
		local g=Duel.SelectMatchingCard(tp,nil,tp,0,LOCATION_ONFIELD,1,1,nil)
		if #g>0 then
			Duel.HintSelection(g)
			Duel.Destroy(g,REASON_EFFECT)
		end
	elseif op==2 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SET)
		local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.setfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,1,nil)
		if #g>0 then Duel.SSet(tp,g) end
	end
end
`,Sn=`--레밍턴 · DH
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 패에서: 자신의 패/필드의 다른 카드 1장을 파괴하고 이 카드를 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DESTROY+CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,{id,0})
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	--② 자신 DH 몬스터 공격력/수비력 + 필드의 DH 몬스터 수 × 200
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_UPDATE_ATTACK)
	e2:SetRange(LOCATION_MZONE)
	e2:SetTargetRange(LOCATION_MZONE,0)
	e2:SetTarget(function(e,tc) return tc:IsSetCard(SET_DH) end)
	e2:SetValue(s.val)
	c:RegisterEffect(e2)
	local e3=e2:Clone()
	e3:SetCode(EFFECT_UPDATE_DEFENSE)
	c:RegisterEffect(e3)
end
function s.val(e,c)
	return Duel.GetMatchingGroupCount(function(x) return x:IsFaceup() and x:IsSetCard(SET_DH) end,0,LOCATION_MZONE,LOCATION_MZONE,nil)*200
end
function s.desfilter(c,tp) return c:IsDestructable() and Duel.GetMZoneCount(tp,c)>0 end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsCanBeSpecialSummoned(e,0,tp,false,false)
		and Duel.IsExistingMatchingCard(s.desfilter,tp,LOCATION_HAND+LOCATION_ONFIELD,0,1,c,tp) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,nil,1,tp,LOCATION_HAND+LOCATION_ONFIELD)
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,0,0)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,s.desfilter,tp,LOCATION_HAND+LOCATION_ONFIELD,0,1,1,c,tp)
	if #g>0 and Duel.Destroy(g,REASON_EFFECT)>0 and c:IsRelateToEffect(e) and Duel.GetLocationCount(tp,LOCATION_MZONE)>0 then
		Duel.SpecialSummon(c,0,tp,tp,false,false,POS_FACEUP)
	end
end
`,An=`--DH 차덕
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 상대는 자신 필드의 DH 몬스터를 효과의 대상으로 할 수 없음
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_IGNORE_IMMUNE)
	e1:SetCode(EFFECT_CANNOT_BE_EFFECT_TARGET)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(LOCATION_MZONE,0)
	e1:SetTarget(function(e,tc) return tc:IsSetCard(SET_DH) end)
	e1:SetValue(aux.tgoval)
	c:RegisterEffect(e1)
	--② 드로우 이외로 패에: "마인화"가 쓰인 카드를 덱/묘지에서 패에 (확정: 마인화 자체 포함)
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,0))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_TO_HAND)
	e2:SetCountLimit(1,{id,0})
	e2:SetCondition(function(e) return not e:GetHandler():IsReason(REASON_DRAW) end)
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.thfilter(c) return Orika.IsMainkaListed(c) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK+LOCATION_GRAVE,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK+LOCATION_GRAVE)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.thfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,gn=`--DH 시은
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 이 카드를 릴리스: 필드의 카드 1장을 대상으로 제외
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_REMOVE)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCountLimit(1,{id,0})
	e1:SetCost(s.rmcost)
	e1:SetTarget(s.rmtg)
	e1:SetOperation(s.rmop)
	c:RegisterEffect(e1)
	--② 릴리스되었을 경우: 덱/묘지에서 "마인화" 패에
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_RELEASE)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.thtg)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.rmcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return true end
	Duel.Release(c,REASON_COST)
end
function s.rmtg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	local c=e:GetHandler()
	if chkc then return chkc:IsOnField() and chkc:IsAbleToRemove() and chkc~=c end
	if chk==0 then return Duel.IsExistingTarget(Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,c) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
	local g=Duel.SelectTarget(tp,Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,1,c)
	Duel.SetOperationInfo(0,CATEGORY_REMOVE,g,1,0,0)
end
function s.rmop(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) then Duel.Remove(tc,POS_FACEUP,REASON_EFFECT) end
end
function s.thfilter(c) return c:IsCode(CARD_MAINKA) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK+LOCATION_GRAVE,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK+LOCATION_GRAVE)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.thfilter),tp,LOCATION_DECK+LOCATION_GRAVE,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,On=`--DH D 고양이
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Link.AddProcedure(c,aux.FilterBoolFunctionEx(Card.IsSetCard,SET_DH),2,2)
	--① 링크 소환 성공: 이 턴 DH 몬스터 1장 추가 일반 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_LINK) end)
	e1:SetOperation(s.esop)
	c:RegisterEffect(e1)
	--② 융합 소재로 제외: 이 카드 이외의 자신의 제외된 몬스터 1장 수비 표시 특수 소환
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_REMOVE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e) local h=e:GetHandler() return h:IsReason(REASON_FUSION) and h:IsReason(REASON_MATERIAL) end)
	e2:SetTarget(s.sptg)
	e2:SetOperation(s.spop)
	c:RegisterEffect(e2)
	--③ 자신 필드에 DH 몬스터가 있는 한: 상대 몬스터는 공격력이 가장 높은 몬스터만 공격, 가능하면 공격해야 함
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_CANNOT_SELECT_BATTLE_TARGET)
	e3:SetRange(LOCATION_MZONE)
	e3:SetTargetRange(0,LOCATION_MZONE)
	e3:SetCondition(s.lockcon)
	e3:SetValue(s.atlimit)
	c:RegisterEffect(e3)
	local e4=Effect.CreateEffect(c)
	e4:SetType(EFFECT_TYPE_FIELD)
	e4:SetCode(EFFECT_MUST_ATTACK)
	e4:SetRange(LOCATION_MZONE)
	e4:SetTargetRange(0,LOCATION_MZONE)
	e4:SetCondition(s.lockcon)
	c:RegisterEffect(e4)
end
function s.esop(e,tp,eg,ep,ev,re,r,rp)
	local e1=Effect.CreateEffect(e:GetHandler())
	e1:SetDescription(aux.Stringid(id,2))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_EXTRA_SUMMON_COUNT)
	e1:SetTargetRange(LOCATION_HAND+LOCATION_MZONE,0)
	e1:SetTarget(function(_,tc) return tc:IsSetCard(SET_DH) end)
	e1:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e1,tp)
end
function s.spfilter(c,e,tp) return c:IsFaceup() and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_REMOVED,0,1,c,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_REMOVED)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,s.spfilter,tp,LOCATION_REMOVED,0,1,1,e:GetHandler(),e,tp)
	if #g>0 then Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP_DEFENSE) end
end
function s.lockcon(e)
	local tp=e:GetHandlerPlayer()
	return Duel.IsExistingMatchingCard(function(x) return x:IsFaceup() and x:IsSetCard(SET_DH) end,tp,LOCATION_MZONE,0,1,nil)
end
function s.atlimit(e,c)
	local tp=e:GetHandlerPlayer()
	local g=Duel.GetMatchingGroup(Card.IsFaceup,tp,LOCATION_MZONE,0,nil)
	if #g==0 then return false end
	local mg=g:GetMaxGroup(Card.GetAttack)
	return not mg:IsContains(c)
end
`,Nn=`--DH D 가위
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Link.AddProcedure(c,nil,2,99,s.lcheck)
	--① 링크 소환 성공: 패/덱에서 DH 몬스터를 링크 앞 메인 몬스터 존에 수비 표시 특수 소환 (시은이면 1장 드로우)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_DRAW)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_LINK) end)
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	--② 상대 공격 선언시: 자신 DH 몬스터 1장 파괴, 공격 무효, 그 후 상대 카드 1장 파괴 가능
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_DESTROY)
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_O)
	e2:SetCode(EVENT_ATTACK_ANNOUNCE)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e,tp) return Duel.GetAttacker():IsControler(1-tp) end)
	e2:SetTarget(s.natg)
	e2:SetOperation(s.naop)
	c:RegisterEffect(e2)
	--③ 상대에 의해 파괴: 묘지/제외의 링크 2 이하 링크 몬스터 특수 소환
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e3:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e3:SetProperty(EFFECT_FLAG_DELAY)
	e3:SetCode(EVENT_DESTROYED)
	e3:SetCountLimit(1,{id,2})
	e3:SetCondition(s.rvcon)
	e3:SetTarget(s.rvtg)
	e3:SetOperation(s.rvop)
	c:RegisterEffect(e3)
end
function s.lcheck(g,lc,sumtype,tp) return g:IsExists(Card.IsSetCard,1,nil,SET_DH,lc,sumtype,tp) end
function s.zone(c,tp) return c:GetLinkedZone(tp)&0x1f end
function s.spfilter(c,e,tp,zone) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE,tp,zone) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local zone=s.zone(e:GetHandler(),tp)
	if chk==0 then return zone~=0 and Duel.GetLocationCount(tp,LOCATION_MZONE,tp,LOCATION_REASON_TOFIELD,zone)>0
		and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_HAND+LOCATION_DECK,0,1,nil,e,tp,zone) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_HAND+LOCATION_DECK)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) then return end
	local zone=s.zone(c,tp)
	if zone==0 or Duel.GetLocationCount(tp,LOCATION_MZONE,tp,LOCATION_REASON_TOFIELD,zone)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,s.spfilter,tp,LOCATION_HAND+LOCATION_DECK,0,1,1,nil,e,tp,zone):GetFirst()
	if tc and Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP_DEFENSE,zone)>0 and tc:IsOriginalCode(CARD_DH_SIEUN) and Duel.IsPlayerCanDraw(tp,1) then
		Duel.BreakEffect()
		Duel.Draw(tp,1,REASON_EFFECT)
	end
end
function s.dhfilter(c) return c:IsFaceup() and c:IsSetCard(SET_DH) and c:IsDestructable() end
function s.natg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.dhfilter,tp,LOCATION_MZONE,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,nil,1,tp,LOCATION_MZONE)
end
function s.naop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,s.dhfilter,tp,LOCATION_MZONE,0,1,1,nil)
	if #g==0 or Duel.Destroy(g,REASON_EFFECT)==0 then return end
	if not Duel.NegateAttack() then return end
	local og=Duel.GetMatchingGroup(nil,tp,0,LOCATION_ONFIELD,nil)
	if #og>0 and Duel.SelectYesNo(tp,aux.Stringid(id,3)) then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
		local dg=og:Select(tp,1,1,nil)
		Duel.HintSelection(dg)
		Duel.Destroy(dg,REASON_EFFECT)
	end
end
function s.rvcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:IsPreviousControler(tp) and c:IsPreviousLocation(LOCATION_ONFIELD)
		and ((rp==1-tp and c:IsReason(REASON_EFFECT)) or c:IsReason(REASON_BATTLE))
end
function s.rvfilter(c,e,tp)
	return c:IsType(TYPE_LINK) and c:IsLinkBelow(2) and (c:IsLocation(LOCATION_GRAVE) or c:IsFaceup())
		and c:IsCanBeSpecialSummoned(e,0,tp,false,false)
end
function s.rvtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and Duel.IsExistingMatchingCard(s.rvfilter,tp,LOCATION_GRAVE+LOCATION_REMOVED,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE+LOCATION_REMOVED)
end
function s.rvop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.rvfilter),tp,LOCATION_GRAVE+LOCATION_REMOVED,0,1,1,nil,e,tp)
	if #g>0 then Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP) end
end
`,In=`--DH 시선
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 발동 시: 덱에서 DH 몬스터 1장을 패에 넣을 수 있다 (이 카드명의 카드는 1턴에 1장)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetCountLimit(1,id,EFFECT_COUNT_CODE_OATH)
	e1:SetOperation(s.actop)
	c:RegisterEffect(e1)
	--② 상대 패를 무작위로 1장 확인, 종류에 따라 적용
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_DRAW+CATEGORY_ATKCHANGE)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_SZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e,tp) return Duel.GetFieldGroupCount(tp,0,LOCATION_HAND)>0 end)
	e2:SetOperation(s.peekop)
	c:RegisterEffect(e2)
	--③ 상대 메인 페이즈: 자신 DH 몬스터(링크 제외) 수비력 +1000, 수비 표시, 그 후 이 카드 파괴
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_DEFCHANGE+CATEGORY_POSITION+CATEGORY_DESTROY)
	e3:SetType(EFFECT_TYPE_QUICK_O)
	e3:SetCode(EVENT_FREE_CHAIN)
	e3:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e3:SetRange(LOCATION_SZONE)
	e3:SetCountLimit(1,{id,2})
	e3:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END)
	e3:SetCondition(function(e,tp) return Duel.GetTurnPlayer()==1-tp and Duel.IsMainPhase() end)
	e3:SetTarget(s.deftg)
	e3:SetOperation(s.defop)
	c:RegisterEffect(e3)
	--④ 제외되었을 경우: 덱에서 DH 몬스터 1장을 패에 넣을 수 있다
	local e4=Effect.CreateEffect(c)
	e4:SetDescription(aux.Stringid(id,3))
	e4:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e4:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e4:SetProperty(EFFECT_FLAG_DELAY)
	e4:SetCode(EVENT_REMOVE)
	e4:SetCountLimit(1,{id,3})
	e4:SetTarget(s.thtg)
	e4:SetOperation(s.thop)
	c:RegisterEffect(e4)
end
function s.thfilter(c) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsAbleToHand() end
function s.actop(e,tp,eg,ep,ev,re,r,rp)
	if not e:GetHandler():IsRelateToEffect(e) then return end
	local g=Duel.GetMatchingGroup(s.thfilter,tp,LOCATION_DECK,0,nil)
	if #g>0 and Duel.SelectYesNo(tp,aux.Stringid(id,0)) then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local sg=g:Select(tp,1,1,nil)
		Duel.SendtoHand(sg,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,sg)
	end
end
function s.peekop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) then return end
	local g=Duel.GetFieldGroup(tp,0,LOCATION_HAND)
	if #g==0 then return end
	local tc=g:RandomSelect(tp,1):GetFirst()
	Duel.ConfirmCards(tp,tc)
	Duel.ShuffleHand(1-tp)
	if tc:IsMonster() then
		Duel.Draw(tp,1,REASON_EFFECT)
	elseif tc:IsSpell() then
		local mg=Duel.GetMatchingGroup(Card.IsFaceup,tp,LOCATION_MZONE,0,nil)
		if #mg==0 then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATKDEF)
		local mc=mg:Select(tp,1,1,nil):GetFirst()
		Duel.HintSelection(mc)
		local e1=Effect.CreateEffect(c)
		e1:SetDescription(aux.Stringid(id,4))
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_ATTACK)
		e1:SetValue(300)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		mc:RegisterEffect(e1)
	elseif tc:IsTrap() then
		if Duel.GetLocationCount(tp,LOCATION_SZONE)<=0 then return end
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SET)
		local sg=Duel.SelectMatchingCard(tp,function(x) return x:IsSetCard(SET_DH) and x:IsTrap() and x:IsSSetable() end,tp,LOCATION_DECK,0,1,1,nil)
		if #sg>0 then Duel.SSet(tp,sg) end
	end
end
function s.deffilter(c) return c:IsFaceup() and c:IsSetCard(SET_DH) and not c:IsType(TYPE_LINK) end
function s.deftg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsControler(tp) and s.deffilter(chkc) end
	if chk==0 then return Duel.IsExistingTarget(s.deffilter,tp,LOCATION_MZONE,0,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_FACEUP)
	Duel.SelectTarget(tp,s.deffilter,tp,LOCATION_MZONE,0,1,1,nil)
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,e:GetHandler(),1,0,0)
end
function s.defop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) and tc:IsFaceup() then
		local e1=Effect.CreateEffect(c)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_UPDATE_DEFENSE)
		e1:SetValue(1000)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
		if tc:IsAttackPos() then Duel.ChangePosition(tc,POS_FACEUP_DEFENSE) end
	end
	if c:IsRelateToEffect(e) then
		Duel.BreakEffect()
		Duel.Destroy(c,REASON_EFFECT)
	end
end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetPossibleOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	local g=Duel.GetMatchingGroup(s.thfilter,tp,LOCATION_DECK,0,nil)
	if #g==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local sg=g:Select(tp,1,1,nil)
	Duel.SendtoHand(sg,nil,REASON_EFFECT)
	Duel.ConfirmCards(1-tp,sg)
end
`,hn=`--DH 버그
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 몬스터 효과 발동시: 그 카드를 제외하거나, 효과를 무효로 하고 파괴
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_CHAINING)
	e1:SetCondition(function(e,tp,eg,ep,ev,re) return re:IsMonsterEffect() end)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
	--② 제외되었을 경우: 덱에서 DH 몬스터 1장을 패에 넣을 수 있다
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,3))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_REMOVE)
	e2:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk) if chk==0 then return true end Duel.SetPossibleOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK) end)
	e2:SetOperation(s.thop)
	c:RegisterEffect(e2)
end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	local rc=re:GetHandler()
	local b1=rc:IsRelateToEffect(re) and rc:IsAbleToRemove()
	local b2=Duel.IsChainDisablable(ev)
	if chk==0 then return b1 or b2 end
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,1)},{b2,aux.Stringid(id,2)})
	e:SetLabel(op)
	if op==1 then
		e:SetCategory(CATEGORY_REMOVE)
		Duel.SetOperationInfo(0,CATEGORY_REMOVE,eg,1,0,0)
	else
		e:SetCategory(CATEGORY_DISABLE+CATEGORY_DESTROY)
		Duel.SetOperationInfo(0,CATEGORY_DISABLE,eg,1,0,0)
		if rc:IsDestructable() and rc:IsRelateToEffect(re) then Duel.SetOperationInfo(0,CATEGORY_DESTROY,eg,1,0,0) end
	end
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local rc=re:GetHandler()
	if e:GetLabel()==1 then
		if rc:IsRelateToEffect(re) then Duel.Remove(rc,POS_FACEUP,REASON_EFFECT) end
	else
		if Duel.NegateEffect(ev) and rc:IsRelateToEffect(re) then Duel.Destroy(rc,REASON_EFFECT) end
	end
end
function s.thfilter(c) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsAbleToHand() end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	local g=Duel.GetMatchingGroup(s.thfilter,tp,LOCATION_DECK,0,nil)
	if #g==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local sg=g:Select(tp,1,1,nil)
	Duel.SendtoHand(sg,nil,REASON_EFFECT)
	Duel.ConfirmCards(1-tp,sg)
end
`,mn=`--마인화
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
`,Rn=`--DH 리벤지
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 자신 필드에 DH 몬스터: 상대 앞면 카드 1장 효과 무효 / 묘지의 DH 몬스터 패에 (이 카드명의 카드는 1턴에 1장)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END+TIMING_END_PHASE)
	e1:SetCountLimit(1,id,EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(function(e,tp) return Duel.IsExistingMatchingCard(function(x) return x:IsFaceup() and x:IsSetCard(SET_DH) end,tp,LOCATION_MZONE,0,1,nil) end)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.thfilter(c) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsAbleToHand() end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	local b1=Duel.IsExistingMatchingCard(Card.IsNegatable,tp,0,LOCATION_ONFIELD,1,nil)
	local b2=Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_GRAVE,0,1,nil)
	if chk==0 then return b1 or b2 end
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,1)},{b2,aux.Stringid(id,2)})
	e:SetLabel(op)
	if op==1 then
		e:SetCategory(CATEGORY_DISABLE)
		Duel.SetOperationInfo(0,CATEGORY_DISABLE,nil,1,1-tp,LOCATION_ONFIELD)
	else
		e:SetCategory(CATEGORY_TOHAND)
		Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_GRAVE)
	end
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	if e:GetLabel()==1 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_NEGATE)
		local tc=Duel.SelectMatchingCard(tp,Card.IsNegatable,tp,0,LOCATION_ONFIELD,1,1,nil):GetFirst()
		if tc then
			Duel.HintSelection(tc)
			Orika.NegateCard(e:GetHandler(),tc)
		end
	else
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.thfilter),tp,LOCATION_GRAVE,0,1,1,nil)
		if #g>0 then
			Duel.SendtoHand(g,nil,REASON_EFFECT)
			Duel.ConfirmCards(1-tp,g)
		end
	end
end
`,Fn=`--DH 리본
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 패 1장 버리고: 묘지의 DH 몬스터 1장 수비 표시 특수 소환 (이 카드명의 효과는 1턴에 1번)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetCountLimit(1,id)
	e1:SetCost(s.cost)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Orika.CostDiscardCheck(tp,e:GetHandler()) end
	Orika.CostDiscard(tp,e:GetHandler())
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE,0,1,1,nil,e,tp)
	if #g>0 then Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP_DEFENSE) end
end
`,Dn=`--버그의 마인
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--"DH 차덕" + 카드명이 다른 DH 몬스터 2장
	Fusion.AddProcMixN(c,true,true,CARD_DH_CHADUK,1,s.matfilter,2)
	--① 자신 필드의 DH 카드의 효과는 무효화되지 않음
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_CANNOT_DISABLE)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(LOCATION_ONFIELD,0)
	e1:SetTarget(function(e,tc) return tc:IsSetCard(SET_DH) end)
	c:RegisterEffect(e1)
	local e1b=Effect.CreateEffect(c)
	e1b:SetType(EFFECT_TYPE_FIELD)
	e1b:SetCode(EFFECT_CANNOT_DISEFFECT)
	e1b:SetRange(LOCATION_MZONE)
	e1b:SetValue(function(e,ct)
		local te,p,loc=Duel.GetChainInfo(ct,CHAININFO_TRIGGERING_EFFECT,CHAININFO_TRIGGERING_PLAYER,CHAININFO_TRIGGERING_LOCATION)
		return p==e:GetHandlerPlayer() and loc&LOCATION_ONFIELD~=0 and te:GetHandler():IsSetCard(SET_DH)
	end)
	c:RegisterEffect(e1b)
	--② 자신/상대 메인 페이즈: 덱에서 DH 몬스터 특수 소환, 그 후 필드의 카드 1장 효과 무효 가능
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,0))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_DISABLE)
	e2:SetType(EFFECT_TYPE_QUICK_O)
	e2:SetCode(EVENT_FREE_CHAIN)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,0})
	e2:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END)
	e2:SetCondition(function() return Duel.IsMainPhase() end)
	e2:SetTarget(s.sptg)
	e2:SetOperation(s.spop)
	c:RegisterEffect(e2)
	--③ 효과로는 파괴되지 않음
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_SINGLE)
	e3:SetProperty(EFFECT_FLAG_SINGLE_RANGE)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCode(EFFECT_INDESTRUCTABLE_EFFECT)
	e3:SetValue(1)
	c:RegisterEffect(e3)
	--④ 상대의 마법/함정 효과 발동시: 발동 무효, 제외
	local e4=Effect.CreateEffect(c)
	e4:SetDescription(aux.Stringid(id,1))
	e4:SetCategory(CATEGORY_NEGATE+CATEGORY_REMOVE)
	e4:SetType(EFFECT_TYPE_QUICK_O)
	e4:SetCode(EVENT_CHAINING)
	e4:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e4:SetRange(LOCATION_MZONE)
	e4:SetCountLimit(1,{id,1})
	e4:SetCondition(function(e,tp,eg,ep,ev,re,r,rp)
		return rp==1-tp and re:IsSpellTrapEffect() and Duel.IsChainNegatable(ev) and not e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED)
	end)
	e4:SetTarget(s.negtg)
	e4:SetOperation(s.negop)
	c:RegisterEffect(e4)
end
function s.matfilter(c,fc,sumtype,tp,sub,mg,sg)
	return c:IsSetCard(SET_DH,fc,sumtype,tp) and (not sg or not sg:IsExists(s.samename,1,c,c:GetCode(fc,sumtype,tp),fc,sumtype,tp))
end
function s.samename(c,code,fc,sumtype,tp) return c:IsSummonCode(fc,sumtype,tp,code) end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_DH) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_DECK,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_DECK)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,s.spfilter,tp,LOCATION_DECK,0,1,1,nil,e,tp)
	if #g==0 or Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP)==0 then return end
	local ng=Duel.GetMatchingGroup(Card.IsNegatable,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,nil)
	if #ng>0 and Duel.SelectYesNo(tp,aux.Stringid(id,2)) then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_NEGATE)
		local tc=ng:Select(tp,1,1,nil):GetFirst()
		Duel.HintSelection(tc)
		Orika.NegateCard(e:GetHandler(),tc)
	end
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
	if re:GetHandler():IsAbleToRemove() and re:GetHandler():IsRelateToEffect(re) then Duel.SetOperationInfo(0,CATEGORY_REMOVE,eg,1,0,0) end
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.NegateActivation(ev) and re:GetHandler():IsRelateToEffect(re) then
		Duel.Remove(eg,POS_FACEUP,REASON_EFFECT)
	end
end
`,Ln=`--가위의 마인
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Fusion.AddProcMix(c,true,true,CARD_DH_SIEUN,CARD_DH_DSCISSORS)
	--① 융합 소환 성공: 자신 묘지/제외의 DH 몬스터 2장까지 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1:SetCountLimit(1,{id,0})
	e1:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_FUSION) end)
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	--② 필드의 카드 1장을 대상으로 제외
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_REMOVE)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.rmtg)
	e2:SetOperation(s.rmop)
	c:RegisterEffect(e2)
	--③ 서로의 제외된 카드 수 × 200 자신 DH 몬스터 공격력 증가
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_UPDATE_ATTACK)
	e3:SetRange(LOCATION_MZONE)
	e3:SetTargetRange(LOCATION_MZONE,0)
	e3:SetTarget(function(e,tc) return tc:IsSetCard(SET_DH) end)
	e3:SetValue(function(e) return Duel.GetFieldGroupCount(0,LOCATION_REMOVED,LOCATION_REMOVED)*200 end)
	c:RegisterEffect(e3)
	--④ 상대의 몬스터/마법 효과 발동시: 발동 무효, 파괴
	local e4=Effect.CreateEffect(c)
	e4:SetDescription(aux.Stringid(id,2))
	e4:SetCategory(CATEGORY_NEGATE+CATEGORY_DESTROY)
	e4:SetType(EFFECT_TYPE_QUICK_O)
	e4:SetCode(EVENT_CHAINING)
	e4:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e4:SetRange(LOCATION_MZONE)
	e4:SetCountLimit(1,{id,2})
	e4:SetCondition(function(e,tp,eg,ep,ev,re,r,rp)
		return rp==1-tp and (re:IsMonsterEffect() or re:IsActiveType(TYPE_SPELL)) and Duel.IsChainNegatable(ev) and not e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED)
	end)
	e4:SetTarget(s.negtg)
	e4:SetOperation(s.negop)
	c:RegisterEffect(e4)
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_DH) and c:IsMonster() and (c:IsLocation(LOCATION_GRAVE) or c:IsFaceup()) and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE+LOCATION_REMOVED,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE+LOCATION_REMOVED)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	local ft=math.min(2,(Duel.GetLocationCount(tp,LOCATION_MZONE)))
	if ft<=0 then return end
	if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then ft=1 end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE+LOCATION_REMOVED,0,1,ft,nil,e,tp)
	if #g>0 then Duel.SpecialSummon(g,0,tp,tp,false,false,POS_FACEUP) end
end
function s.rmtg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsOnField() and chkc:IsAbleToRemove() end
	if chk==0 then return Duel.IsExistingTarget(Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
	local g=Duel.SelectTarget(tp,Card.IsAbleToRemove,tp,LOCATION_ONFIELD,LOCATION_ONFIELD,1,1,nil)
	Duel.SetOperationInfo(0,CATEGORY_REMOVE,g,1,0,0)
end
function s.rmop(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) then Duel.Remove(tc,POS_FACEUP,REASON_EFFECT) end
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
	if re:GetHandler():IsDestructable() and re:GetHandler():IsRelateToEffect(re) then Duel.SetOperationInfo(0,CATEGORY_DESTROY,eg,1,0,0) end
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.NegateActivation(ev) and re:GetHandler():IsRelateToEffect(re) then
		Duel.Destroy(eg,REASON_EFFECT)
	end
end
`,Gn=`--스카이블루 · 확격보
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	Pendulum.AddProcedure(c)
	--④ 필드에서 묘지로 보내질 경우 엑스트라 덱 대신 묘지로
	Orika.AddGraveInsteadOfExtra(c)
	--펜듈럼 ①: 이 카드를 수비 표시 특수 소환, 덱에서 "확격보" 카드 1장 묘지로
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_TOGRAVE)
	p1:SetType(EFFECT_TYPE_IGNITION)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetTarget(s.psptg)
	p1:SetOperation(s.pspop)
	c:RegisterEffect(p1)
	--① 묘지의 "확격보" 몬스터 특수 소환 (효과 무효, 엔드 페이즈에 파괴) — 확정: ①②는 각각 1턴에 1번
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,1))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_IGNITION)
	e1:SetRange(LOCATION_MZONE)
	e1:SetCountLimit(1,{id,1})
	e1:SetTarget(s.sptg)
	e1:SetOperation(s.spop)
	c:RegisterEffect(e1)
	Orika.AddAwakenedQuick(c,e1)
	--② 이 카드 이외의 자신 몬스터 1~2장 파괴: 덱에서 그 수만큼 "확격보" 몬스터 특수 소환, 레벨 조정 (확정 2026-12-18)
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,2))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_LVCHANGE+CATEGORY_DESTROY)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,2})
	e2:SetCost(s.xcost)
	e2:SetTarget(s.xtg)
	e2:SetOperation(s.xop)
	c:RegisterEffect(e2)
	Orika.AddAwakenedQuick(c,e2)
	--③ 자신의 엔드 페이즈에 뒷면 표시로 제외 (확정: 몬스터 존에 있을 때만)
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,5))
	e3:SetCategory(CATEGORY_REMOVE)
	e3:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_F)
	e3:SetCode(EVENT_PHASE+PHASE_END)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCountLimit(1)
	e3:SetCondition(function(e,tp) return Duel.GetTurnPlayer()==tp end)
	e3:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk) if chk==0 then return true end Duel.SetOperationInfo(0,CATEGORY_REMOVE,e:GetHandler(),1,0,0) end)
	e3:SetOperation(function(e) local h=e:GetHandler() if h:IsRelateToEffect(e) then Duel.Remove(h,POS_FACEDOWN,REASON_EFFECT) end end)
	c:RegisterEffect(e3)
end
function s.psptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,c,1,0,0)
	Duel.SetOperationInfo(0,CATEGORY_TOGRAVE,nil,1,tp,LOCATION_DECK)
end
function s.pspop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or Duel.SpecialSummon(c,0,tp,tp,false,false,POS_FACEUP_DEFENSE)==0 then return end
	local g=Duel.GetMatchingGroup(function(x) return x:IsSetCard(SET_HGB) and x:IsAbleToGrave() end,tp,LOCATION_DECK,0,nil)
	if #g==0 then return end
	Duel.BreakEffect()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_TOGRAVE)
	Duel.SendtoGrave(g:Select(tp,1,1,nil),REASON_EFFECT)
end
function s.spfilter(c,e,tp) return c:IsSetCard(SET_HGB) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.sptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.spop(e,tp,eg,ep,ev,re,r,rp)
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE,0,1,1,nil,e,tp):GetFirst()
	if tc and Duel.SpecialSummonStep(tc,0,tp,tp,false,false,POS_FACEUP) then
		Orika.NegateCard(e:GetHandler(),tc,RESET_EVENT+RESETS_STANDARD)
		Duel.SpecialSummonComplete()
		Orika.DestroyAtEnd(e:GetHandler(),tc,tp)
	else
		Duel.SpecialSummonComplete()
	end
end
function s.dspfilter(c,e,tp) return c:IsSetCard(SET_HGB) and c:IsMonster() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.maxsp(e,tp)
	local ft=Duel.GetLocationCount(tp,LOCATION_MZONE)
	if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then ft=math.min(ft,1) end
	return math.min(2,ft,Duel.GetMatchingGroupCount(s.dspfilter,tp,LOCATION_DECK,0,nil,e,tp))
end
-- 코스트: 이 카드 이외의 자신 필드의 몬스터 1~2장 파괴. 파괴한 수만큼 덱에서 특수 소환할 자리가 남아야 한다
function s.desfilter(c) return true end
function s.descheck(e,tp)
	local dn=Duel.GetMatchingGroupCount(s.dspfilter,tp,LOCATION_DECK,0,nil,e,tp)
	if Duel.IsPlayerAffectedByEffect(tp,CARD_BLUEEYES_SPIRIT) then dn=math.min(dn,1) end
	return function(sg) return #sg<=dn and Duel.GetMZoneCount(tp,sg)>=#sg end
end
function s.xcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	local g=Duel.GetMatchingGroup(s.desfilter,tp,LOCATION_MZONE,0,c)
	local ok=s.descheck(e,tp)
	local rescon=function(sg) return ok(sg) end
	if chk==0 then return aux.SelectUnselectGroup(g,e,tp,1,2,rescon,0) end
	local sg=aux.SelectUnselectGroup(g,e,tp,1,2,rescon,1,tp,HINTMSG_DESTROY,rescon)
	Duel.Destroy(sg,REASON_COST)
	--파괴되지 않은 카드가 있어도 고른 수만큼 처리한다 (남는 자리만큼)
	e:SetLabel(#sg)
end
function s.xtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,e:GetLabel(),tp,LOCATION_DECK)
end
function s.hgbfield(c) return c:IsFaceup() and c:IsSetCard(SET_HGB) and c:HasLevel() end
function s.xop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local ct=e:GetLabel()
	ct=math.min(ct,Duel.GetLocationCount(tp,LOCATION_MZONE))
	if ct<=0 then return end
	local g=Duel.GetMatchingGroup(s.dspfilter,tp,LOCATION_DECK,0,nil,e,tp)
	if #g<ct then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local sg=g:Select(tp,ct,ct,nil)
	if Duel.SpecialSummon(sg,0,tp,tp,false,false,POS_FACEUP)==0 then return end
	--그 후: 이 카드의 레벨을 "확격보" 몬스터 1장의 원래 레벨만큼 올리거나, "확격보" 몬스터 1장의 레벨을 9로
	local b1=c:IsRelateToEffect(e) and c:IsFaceup() and c:HasLevel() and Duel.IsExistingMatchingCard(s.hgbfield,tp,LOCATION_MZONE,0,1,nil)
	local b2=Duel.IsExistingMatchingCard(s.hgbfield,tp,LOCATION_MZONE,0,1,nil)
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,3)},{b2,aux.Stringid(id,4)})
	if not op then return end
	Duel.BreakEffect()
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_LVRANK)
	local tc=Duel.SelectMatchingCard(tp,s.hgbfield,tp,LOCATION_MZONE,0,1,1,nil):GetFirst()
	if not tc then return end
	Duel.HintSelection(tc)
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_SINGLE)
	e1:SetReset(RESET_EVENT+RESETS_STANDARD)
	if op==1 then
		e1:SetCode(EFFECT_UPDATE_LEVEL)
		e1:SetValue(tc:GetOriginalLevel())
		c:RegisterEffect(e1)
	else
		e1:SetCode(EFFECT_CHANGE_LEVEL)
		e1:SetValue(9)
		tc:RegisterEffect(e1)
	end
end
`,Mn=`--플라워캣 · 확격보
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	Pendulum.AddProcedure(c)
	--④ 필드에서 묘지로 보내질 경우 엑스트라 덱 대신 묘지로
	Orika.AddGraveInsteadOfExtra(c)
	--펜듈럼 ①: 이 카드를 파괴하고 "확격보" 펜듈럼 몬스터를 패에 넣거나 엑스트라 덱에 앞면으로
	local p1=Effect.CreateEffect(c)
	p1:SetDescription(aux.Stringid(id,0))
	p1:SetCategory(CATEGORY_DESTROY+CATEGORY_TOHAND+CATEGORY_SEARCH+CATEGORY_TOEXTRA)
	p1:SetType(EFFECT_TYPE_IGNITION)
	p1:SetRange(LOCATION_PZONE)
	p1:SetCountLimit(1,{id,0})
	p1:SetTarget(s.ptg)
	p1:SetOperation(s.pop)
	c:RegisterEffect(p1)
	--① "확격보" 몬스터가 필드/묘지에 있으면 패에서 수비 표시 특수 소환
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,1))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE+EFFECT_FLAG_SPSUM_PARAM)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetRange(LOCATION_HAND)
	e1:SetTargetRange(POS_FACEUP_DEFENSE,0)
	e1:SetCountLimit(1,{id,1},EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(s.hspcon)
	c:RegisterEffect(e1)
	--② 싱크로 소재로 묘지로: 묘지의 다른 "확격보" 몬스터 특수 소환 (공격력 2배, 레벨 9, 엔드 페이즈에 제외)
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,2))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY)
	e2:SetCode(EVENT_BE_MATERIAL)
	e2:SetCountLimit(1,{id,2})
	e2:SetCondition(function(e,tp,eg,ep,ev,re,r) return r==REASON_SYNCHRO end)
	e2:SetTarget(s.xtg)
	e2:SetOperation(s.xop)
	c:RegisterEffect(e2)
	--③ 엑시즈 몬스터 효과 발동을 위해 소재로서 제거: "확격보" 마법/함정 서치
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,3))
	e3:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e3:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e3:SetProperty(EFFECT_FLAG_DELAY)
	e3:SetCode(EVENT_TO_GRAVE)
	e3:SetCountLimit(1,{id,3})
	e3:SetCondition(s.xcon)
	e3:SetTarget(s.thtg)
	e3:SetOperation(s.thop)
	c:RegisterEffect(e3)
end
function s.pfilter(c) return c:IsSetCard(SET_HGB) and c:IsType(TYPE_PENDULUM) and c:IsMonster() and (c:IsAbleToHand() or c:IsAbleToExtra()) end
function s.ptg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDestructable() and Duel.IsExistingMatchingCard(s.pfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,c,1,0,0)
end
function s.pop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if not c:IsRelateToEffect(e) or Duel.Destroy(c,REASON_EFFECT)==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SELECT)
	local tc=Duel.SelectMatchingCard(tp,s.pfilter,tp,LOCATION_DECK,0,1,1,nil):GetFirst()
	if not tc then return end
	local op=Duel.SelectEffect(tp,{tc:IsAbleToHand(),aux.Stringid(id,4)},{tc:IsAbleToExtra(),aux.Stringid(id,5)})
	if op==1 then
		Duel.SendtoHand(tc,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,tc)
	elseif op==2 then
		Duel.SendtoExtraP(tc,tp,REASON_EFFECT)
	end
end
function s.hgbmon(c) return c:IsSetCard(SET_HGB) and c:IsMonster() and (c:IsLocation(LOCATION_GRAVE) or c:IsFaceup()) end
function s.hspcon(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and Duel.IsExistingMatchingCard(s.hgbmon,tp,LOCATION_ONFIELD+LOCATION_GRAVE,LOCATION_ONFIELD+LOCATION_GRAVE,1,nil)
end
function s.thfilter(c) return c:IsSetCard(SET_HGB) and c:IsSpellTrap() and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local g=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil)
	if #g>0 then
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
function s.xcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	return c:IsPreviousLocation(LOCATION_OVERLAY) and r&REASON_COST~=0 and re and re:IsActivated() and re:IsActiveType(TYPE_XYZ)
end
function s.xspfilter(c,e,tp) return c:IsSetCard(SET_HGB) and c:IsMonster() and c:HasLevel() and c:IsCanBeSpecialSummoned(e,0,tp,false,false) end
function s.xtg(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.xspfilter,tp,LOCATION_GRAVE,0,1,c,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.xop(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.xspfilter),tp,LOCATION_GRAVE,0,1,1,c,e,tp):GetFirst()
	if tc and Duel.SpecialSummonStep(tc,0,tp,tp,false,false,POS_FACEUP) then
		local e1=Effect.CreateEffect(c)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_SET_ATTACK)
		e1:SetValue(tc:GetBaseAttack()*2)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
		local e2=e1:Clone()
		e2:SetCode(EFFECT_CHANGE_LEVEL)
		e2:SetValue(9)
		tc:RegisterEffect(e2)
		Duel.SpecialSummonComplete()
		Orika.BanishAtEnd(c,tc,tp,false)
	else
		Duel.SpecialSummonComplete()
	end
end
`,xn=`--확격보 라우트
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 묘지로 보내졌을 때: "확격보" 카드 서치 ("때"이므로 타이밍을 놓칠 수 있음)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e1:SetCode(EVENT_TO_GRAVE)
	e1:SetCountLimit(1,{id,0})
	e1:SetTarget(s.thtg(s.thfilter1))
	e1:SetOperation(s.thop(s.thfilter1))
	c:RegisterEffect(e1)
	--② 일반 소환했을 때: "확격보" 펜듈럼 몬스터 서치
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e2:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_O)
	e2:SetCode(EVENT_SUMMON_SUCCESS)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.thtg(s.thfilter2))
	e2:SetOperation(s.thop(s.thfilter2))
	c:RegisterEffect(e2)
	--③ 상대가 이 카드보다 레벨이 높은 몬스터의 효과를 발동했을 때: 이 카드를 덱으로 되돌리고 발동 무효
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,2))
	e3:SetCategory(CATEGORY_NEGATE)
	e3:SetType(EFFECT_TYPE_QUICK_O)
	e3:SetCode(EVENT_CHAINING)
	e3:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCountLimit(1,{id,2})
	e3:SetCondition(s.negcon)
	e3:SetCost(s.negcost)
	e3:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk) if chk==0 then return true end Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0) end)
	e3:SetOperation(function(e,tp,eg,ep,ev) Duel.NegateActivation(ev) end)
	c:RegisterEffect(e3)
end
function s.thfilter1(c) return c:IsSetCard(SET_HGB) and c:IsAbleToHand() end
function s.thfilter2(c) return c:IsSetCard(SET_HGB) and c:IsType(TYPE_PENDULUM) and c:IsMonster() and c:IsAbleToHand() end
function s.thtg(f)
	return function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.IsExistingMatchingCard(f,tp,LOCATION_DECK,0,1,nil) end
		Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
	end
end
function s.thop(f)
	return function(e,tp,eg,ep,ev,re,r,rp)
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local g=Duel.SelectMatchingCard(tp,f,tp,LOCATION_DECK,0,1,1,nil)
		if #g>0 then
			Duel.SendtoHand(g,nil,REASON_EFFECT)
			Duel.ConfirmCards(1-tp,g)
		end
	end
end
function s.negcon(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	local rc=re:GetHandler()
	return rp==1-tp and re:IsMonsterEffect() and rc:GetLevel()>c:GetLevel() and Duel.IsChainNegatable(ev)
		and not c:IsStatus(STATUS_BATTLE_DESTROYED)
end
function s.negcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return true end
	Duel.SendtoDeck(c,nil,SEQ_DECKSHUFFLE,REASON_COST)
end
`,yn=`--확격보 끼야
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 묘지에 "확격보" 몬스터 2장 이상: 패에서 특수 소환, 엔드 페이즈에 패로
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_UNCOPYABLE)
	e1:SetCode(EFFECT_SPSUMMON_PROC)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,{id,0},EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(s.hspcon)
	e1:SetValue(1)
	c:RegisterEffect(e1)
	local e1b=Effect.CreateEffect(c)
	e1b:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_CONTINUOUS)
	e1b:SetCode(EVENT_SPSUMMON_SUCCESS)
	e1b:SetCondition(function(e) return e:GetHandler():IsSummonType(SUMMON_TYPE_SPECIAL+1) end)
	e1b:SetOperation(function(e,tp) local h=e:GetHandler() Orika.ReturnHandAtEnd(h,h,tp) end)
	c:RegisterEffect(e1b)
	--② 자신 필드의 카드 1장 파괴, 덱에서 "확격보" 마법/함정 세트, 그 후 상대 카드 1장 파괴 가능
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_DESTROY)
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,1})
	e2:SetTarget(s.settg)
	e2:SetOperation(s.setop)
	c:RegisterEffect(e2)
	Orika.AddAwakenedQuick(c,e2)
	--③ 자신 필드의 "확격보" 몬스터는 상대가 발동한 카드의 효과를 받지 않음
	local e3=Effect.CreateEffect(c)
	e3:SetType(EFFECT_TYPE_FIELD)
	e3:SetCode(EFFECT_IMMUNE_EFFECT)
	e3:SetRange(LOCATION_MZONE)
	e3:SetTargetRange(LOCATION_MZONE,0)
	e3:SetTarget(function(e,tc) return tc:IsSetCard(SET_HGB) end)
	e3:SetValue(function(e,te) return te:IsActivated() and te:GetOwnerPlayer()~=e:GetHandlerPlayer() end)
	c:RegisterEffect(e3)
end
function s.hspcon(e,c)
	if c==nil then return true end
	local tp=c:GetControler()
	return Duel.GetLocationCount(tp,LOCATION_MZONE)>0
		and Duel.GetMatchingGroupCount(function(x) return x:IsSetCard(SET_HGB) and x:IsMonster() end,tp,LOCATION_GRAVE,0,nil)>=2
end
function s.setfilter(c) return c:IsSetCard(SET_HGB) and c:IsSpellTrap() and c:IsSSetable() end
function s.settg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(Card.IsDestructable,tp,LOCATION_ONFIELD,0,1,nil)
		and Duel.IsExistingMatchingCard(s.setfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_DESTROY,nil,1,tp,LOCATION_ONFIELD)
end
function s.setop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,Card.IsDestructable,tp,LOCATION_ONFIELD,0,1,1,nil)
	if #g==0 or Duel.Destroy(g,REASON_EFFECT)==0 then return end
	local fs=Duel.GetMatchingGroup(s.setfilter,tp,LOCATION_DECK,0,nil)
	if #fs==0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SET)
	local sc=fs:Select(tp,1,1,nil):GetFirst()
	if not sc:IsFieldSpell() and Duel.GetLocationCount(tp,LOCATION_SZONE)<=0 then return end
	if Duel.SSet(tp,sc)==0 then return end
	local og=Duel.GetMatchingGroup(nil,tp,0,LOCATION_ONFIELD,nil)
	if #og>0 and Duel.SelectYesNo(tp,aux.Stringid(id,2)) then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
		local dg=og:Select(tp,1,1,nil)
		Duel.HintSelection(dg)
		Duel.Destroy(dg,REASON_EFFECT)
	end
end
`,Pn=`--확격보 - 확보
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 필드의 다른 "확격보" 카드 1장을 파괴하고 발동: 덱에서 "확격보" 몬스터를 패에 넣거나 특수 소환 (이 카드명의 효과는 1턴에 1번)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH+CATEGORY_SPECIAL_SUMMON)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetCountLimit(1,id)
	e1:SetCost(s.cost)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.cfilter(c,tp) return c:IsSetCard(SET_HGB) and (c:IsFaceup() or c:IsControler(tp)) end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.IsExistingMatchingCard(s.cfilter,tp,LOCATION_ONFIELD,0,1,c,tp) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_DESTROY)
	local g=Duel.SelectMatchingCard(tp,s.cfilter,tp,LOCATION_ONFIELD,0,1,1,c,tp)
	Duel.Destroy(g,REASON_COST)
end
function s.filter(c,e,tp)
	return c:IsSetCard(SET_HGB) and c:IsMonster()
		and (c:IsAbleToHand() or (Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and c:IsCanBeSpecialSummoned(e,0,tp,false,false)))
end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.filter,tp,LOCATION_DECK,0,1,nil,e,tp) end
	Duel.SetPossibleOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
	Duel.SetPossibleOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_DECK)
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SELECT)
	local tc=Duel.SelectMatchingCard(tp,s.filter,tp,LOCATION_DECK,0,1,1,nil,e,tp):GetFirst()
	if not tc then return end
	local b1=tc:IsAbleToHand()
	local b2=Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and tc:IsCanBeSpecialSummoned(e,0,tp,false,false)
	local op=Duel.SelectEffect(tp,{b1,aux.Stringid(id,1)},{b2,aux.Stringid(id,2)})
	if op==1 then
		Duel.SendtoHand(tc,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,tc)
	elseif op==2 then
		Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP)
	end
end
`,Hn=`--확격보 - 격리
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 상대 필드의 몬스터 1장을 대상으로, 턴 종료시까지 효과 무효
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DISABLE)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET+EFFECT_FLAG_DAMAGE_STEP)
	e1:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsControler(1-tp) and chkc:IsNegatableMonster() end
	if chk==0 then return Duel.IsExistingTarget(Card.IsNegatableMonster,tp,0,LOCATION_MZONE,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_NEGATE)
	local g=Duel.SelectTarget(tp,Card.IsNegatableMonster,tp,0,LOCATION_MZONE,1,1,nil)
	Duel.SetOperationInfo(0,CATEGORY_DISABLE,g,1,0,0)
end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) and tc:IsFaceup() then Orika.NegateCard(e:GetHandler(),tc) end
end
`,kn=`--확격보 - 보호
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 몬스터끼리 전투하는 상대의 공격 선언시: 공격 무효, 그 몬스터의 원래 공격력만큼 LP 회복 (이 카드명의 카드는 1턴에 1장)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_RECOVER)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_ATTACK_ANNOUNCE)
	e1:SetCountLimit(1,id,EFFECT_COUNT_CODE_OATH)
	e1:SetCondition(function(e,tp) return Duel.GetAttacker():IsControler(1-tp) and Duel.GetAttackTarget()~=nil end)
	e1:SetTarget(function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return true end
		Duel.SetOperationInfo(0,CATEGORY_RECOVER,nil,0,tp,Duel.GetAttacker():GetBaseAttack())
	end)
	e1:SetOperation(function(e,tp)
		local a=Duel.GetAttacker()
		if a and Duel.NegateAttack() then Duel.Recover(tp,a:GetBaseAttack(),REASON_EFFECT) end
	end)
	c:RegisterEffect(e1)
	--② 자신 필드의 "확격보" 몬스터가 효과로 파괴될 경우, 대신 묘지의 이 카드를 제외
	local e2=Effect.CreateEffect(c)
	e2:SetType(EFFECT_TYPE_CONTINUOUS+EFFECT_TYPE_FIELD)
	e2:SetCode(EFFECT_DESTROY_REPLACE)
	e2:SetRange(LOCATION_GRAVE)
	e2:SetTarget(s.reptg)
	e2:SetValue(s.repval)
	e2:SetOperation(s.repop)
	c:RegisterEffect(e2)
end
function s.repfilter(c,tp)
	return c:IsFaceup() and c:IsSetCard(SET_HGB) and c:IsLocation(LOCATION_MZONE) and c:IsControler(tp)
		and c:IsReason(REASON_EFFECT) and not c:IsReason(REASON_REPLACE)
end
function s.reptg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return e:GetHandler():IsAbleToRemove() and eg:IsExists(s.repfilter,1,nil,tp) end
	return Duel.SelectEffectYesNo(tp,e:GetHandler(),aux.Stringid(id,1))
end
function s.repval(e,c) return s.repfilter(c,e:GetHandlerPlayer()) end
function s.repop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Remove(e:GetHandler(),POS_FACEUP,REASON_EFFECT+REASON_REPLACE)
end
`,bn=`--확격보 연구소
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
`,Un=`--확격보 - 탈출
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	--① 자신 필드의 카드 1장을 제외하고 발동: 묘지의 몬스터 수비 표시 특수 소환, 레벨을 필드 몬스터의 레벨/랭크와 같게, 그 후 엑시즈 소환 가능
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_SPECIAL_SUMMON+CATEGORY_LVCHANGE)
	e1:SetType(EFFECT_TYPE_ACTIVATE)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetHintTiming(0,TIMING_MAIN_END+TIMING_END_PHASE)
	e1:SetCountLimit(1,{id,0})
	e1:SetCost(s.cost)
	e1:SetTarget(s.target)
	e1:SetOperation(s.activate)
	c:RegisterEffect(e1)
	--② 묘지에 있고 자신 엑시즈 몬스터가 필드에서 묘지로: 이 카드를 제외하고 그 몬스터를 수비 표시 특수 소환
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,1))
	e2:SetCategory(CATEGORY_SPECIAL_SUMMON)
	e2:SetType(EFFECT_TYPE_FIELD+EFFECT_TYPE_TRIGGER_O)
	e2:SetProperty(EFFECT_FLAG_DELAY+EFFECT_FLAG_CARD_TARGET)
	e2:SetCode(EVENT_TO_GRAVE)
	e2:SetRange(LOCATION_GRAVE)
	e2:SetCountLimit(1,{id,1})
	e2:SetCondition(function(e,tp,eg) return eg:IsExists(s.xyzfilter,1,nil,tp) end)
	e2:SetCost(Orika.BanishSelfCost)
	e2:SetTarget(s.rvtg)
	e2:SetOperation(s.rvop)
	c:RegisterEffect(e2)
end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return Duel.IsExistingMatchingCard(nil,tp,LOCATION_ONFIELD,0,1,c) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_REMOVE)
	local g=Duel.SelectMatchingCard(tp,nil,tp,LOCATION_ONFIELD,0,1,1,c)
	Duel.Remove(g,POS_FACEUP,REASON_COST)
end
function s.spfilter(c,e,tp) return c:IsMonster() and c:HasLevel() and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.target(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and Duel.IsExistingMatchingCard(s.spfilter,tp,LOCATION_GRAVE,0,1,nil,e,tp) end
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,nil,1,tp,LOCATION_GRAVE)
end
function s.lvsrc(c) return c:IsFaceup() and (c:HasLevel() or c:GetRank()>0) end
function s.activate(e,tp,eg,ep,ev,re,r,rp)
	local c=e:GetHandler()
	if Duel.GetLocationCount(tp,LOCATION_MZONE)<=0 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local tc=Duel.SelectMatchingCard(tp,aux.NecroValleyFilter(s.spfilter),tp,LOCATION_GRAVE,0,1,1,nil,e,tp):GetFirst()
	if not tc or Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP_DEFENSE)==0 then return end
	local g=Duel.GetMatchingGroup(s.lvsrc,tp,LOCATION_MZONE,0,tc)
	if #g>0 then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_LVRANK)
		local sc=g:Select(tp,1,1,nil):GetFirst()
		Duel.HintSelection(sc)
		local lv=sc:HasLevel() and sc:GetLevel() or sc:GetRank()
		local e1=Effect.CreateEffect(c)
		e1:SetType(EFFECT_TYPE_SINGLE)
		e1:SetCode(EFFECT_CHANGE_LEVEL)
		e1:SetValue(lv)
		e1:SetReset(RESET_EVENT+RESETS_STANDARD)
		tc:RegisterEffect(e1)
	end
	--그 후, 이 효과로 특수 소환한 몬스터를 반드시 포함하여 엑시즈 소환할 수 있다
	local xg=Duel.GetMatchingGroup(function(xc) return xc:IsXyzSummonable(tc) end,tp,LOCATION_EXTRA,0,nil)
	if #xg>0 and Duel.SelectYesNo(tp,aux.Stringid(id,2)) then
		Duel.BreakEffect()
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
		local xc=xg:Select(tp,1,1,nil):GetFirst()
		Duel.XyzSummon(tp,xc,tc)
	end
end
function s.xyzfilter(c,tp)
	return c:IsType(TYPE_XYZ) and c:IsPreviousLocation(LOCATION_MZONE) and c:IsPreviousControler(tp) and c:IsLocation(LOCATION_GRAVE)
end
function s.rvfilter(c,e,tp) return s.xyzfilter(c,tp) and c:IsCanBeEffectTarget(e) and c:IsCanBeSpecialSummoned(e,0,tp,false,false,POS_FACEUP_DEFENSE) end
function s.rvtg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return eg:IsContains(chkc) and s.rvfilter(chkc,e,tp) end
	if chk==0 then return Duel.GetLocationCount(tp,LOCATION_MZONE)>0 and eg:IsExists(s.rvfilter,1,nil,e,tp) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_SPSUMMON)
	local g=eg:FilterSelect(tp,s.rvfilter,1,1,nil,e,tp)
	Duel.SetTargetCard(g)
	Duel.SetOperationInfo(0,CATEGORY_SPECIAL_SUMMON,g,1,0,0)
end
function s.rvop(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) then Duel.SpecialSummon(tc,0,tp,tp,false,false,POS_FACEUP_DEFENSE) end
end
`,vn=`--확보하고, 격리하고, 보호하라!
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
`,Yn=`--확격보 · 차몽
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	Link.AddProcedure(c,nil,2,2)
	--① 링크 앞 몬스터 공격력 +700
	local e1=Effect.CreateEffect(c)
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetCode(EFFECT_UPDATE_ATTACK)
	e1:SetRange(LOCATION_MZONE)
	e1:SetTargetRange(LOCATION_MZONE,LOCATION_MZONE)
	e1:SetTarget(function(e,tc) return e:GetHandler():GetLinkedGroup():IsContains(tc) end)
	e1:SetValue(700)
	c:RegisterEffect(e1)
	--② 펜듈럼 존이 모두 비어 있을 때: LP 1500 지불, 덱에서 펜듈럼 카드 2장을 펜듈럼 존에
	local e2=Effect.CreateEffect(c)
	e2:SetDescription(aux.Stringid(id,0))
	e2:SetType(EFFECT_TYPE_IGNITION)
	e2:SetRange(LOCATION_MZONE)
	e2:SetCountLimit(1,{id,0})
	e2:SetCondition(function(e,tp) return Duel.CheckLocation(tp,LOCATION_PZONE,0) and Duel.CheckLocation(tp,LOCATION_PZONE,1) end)
	e2:SetCost(function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Duel.CheckLPCost(tp,1500) end
		Duel.PayLPCost(tp,1500)
	end)
	e2:SetTarget(s.pztg)
	e2:SetOperation(s.pzop)
	c:RegisterEffect(e2)
	Orika.AddAwakenedQuick(c,e2)
	--③ 패 1장 버리고: 공격력 또는 수비력이 1400인 몬스터 서치, "확격보"라면 "확격보 연구소"도
	local e3=Effect.CreateEffect(c)
	e3:SetDescription(aux.Stringid(id,1))
	e3:SetCategory(CATEGORY_TOHAND+CATEGORY_SEARCH)
	e3:SetType(EFFECT_TYPE_IGNITION)
	e3:SetRange(LOCATION_MZONE)
	e3:SetCountLimit(1,{id,1})
	e3:SetCost(function(e,tp,eg,ep,ev,re,r,rp,chk)
		if chk==0 then return Orika.CostDiscardCheck(tp) end
		Orika.CostDiscard(tp)
	end)
	e3:SetTarget(s.thtg)
	e3:SetOperation(s.thop)
	c:RegisterEffect(e3)
	Orika.AddAwakenedQuick(c,e3)
end
function s.pzfilter(c) return c:IsType(TYPE_PENDULUM) and not c:IsForbidden() end
function s.pztg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.GetMatchingGroupCount(s.pzfilter,tp,LOCATION_DECK,0,nil)>=2 end
end
function s.pzop(e,tp,eg,ep,ev,re,r,rp)
	if not (Duel.CheckLocation(tp,LOCATION_PZONE,0) and Duel.CheckLocation(tp,LOCATION_PZONE,1)) then return end
	local g=Duel.GetMatchingGroup(s.pzfilter,tp,LOCATION_DECK,0,nil)
	if #g<2 then return end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_TOFIELD)
	local sg=g:Select(tp,2,2,nil)
	for tc in sg:Iter() do Duel.MoveToField(tc,tp,tp,LOCATION_PZONE,POS_FACEUP,true) end
end
function s.thfilter(c) return c:IsMonster() and (c:IsAttack(1400) or (c:HasDefense() and c:IsDefense(1400))) and c:IsAbleToHand() end
function s.thtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return Duel.IsExistingMatchingCard(s.thfilter,tp,LOCATION_DECK,0,1,nil) end
	Duel.SetOperationInfo(0,CATEGORY_TOHAND,nil,1,tp,LOCATION_DECK)
end
function s.labfilter(c) return c:IsCode(CARD_HGB_LAB) and c:IsAbleToHand() end
function s.thop(e,tp,eg,ep,ev,re,r,rp)
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
	local tc=Duel.SelectMatchingCard(tp,s.thfilter,tp,LOCATION_DECK,0,1,1,nil):GetFirst()
	if not tc or Duel.SendtoHand(tc,nil,REASON_EFFECT)==0 then return end
	Duel.ConfirmCards(1-tp,tc)
	if tc:IsSetCard(SET_HGB) and Duel.IsExistingMatchingCard(s.labfilter,tp,LOCATION_DECK,0,1,nil) and Duel.SelectYesNo(tp,aux.Stringid(id,2)) then
		Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_ATOHAND)
		local g=Duel.SelectMatchingCard(tp,s.labfilter,tp,LOCATION_DECK,0,1,1,nil)
		Duel.SendtoHand(g,nil,REASON_EFFECT)
		Duel.ConfirmCards(1-tp,g)
	end
end
`,Bn=`--확격보 · 스카이블루 BA(밸런스)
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
`,Vn=`--확격보 · 차덕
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
`,Kn=`--확격보 · 스카이블루 A(어웨이크드)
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
`,qn=`--확격보 · 스카이블루 B(버서크)
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	c:EnableReviveLimit()
	--원래 레벨이 9가 아닌 레벨 9 몬스터 × 2
	Xyz.AddProcedure(c,s.mfilter,9,2)
	--① 특수 소환했을 경우(엑시즈 소환이 아니어도): 자신 묘지의 카드 1장을 엑시즈 소재로
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_SINGLE+EFFECT_TYPE_TRIGGER_F)
	e1:SetProperty(EFFECT_FLAG_DELAY)
	e1:SetCode(EVENT_SPSUMMON_SUCCESS)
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
`,Zn=`--스카이블루 (공용): 덱에서 패에 넣기 / 덱에서 특수 소환 / 덱에서 묘지로 보내기를 포함하는 효과가 발동했을 때, 패에서 버리고 그 효과 무효
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DISABLE)
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_CHAINING)
	e1:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,id)
	e1:SetCondition(s.discon)
	e1:SetCost(s.discost)
	e1:SetTarget(s.distg)
	e1:SetOperation(s.disop)
	c:RegisterEffect(e1)
end
--그 체인의 효과 정보에 "loc에서 cat"이 들어 있는가
function s.has(ev,cat,loc)
	local ex,g,gc,dp,dv=Duel.GetOperationInfo(ev,cat)
	if ex and ((dv and (dv&loc)~=0) or (g and g:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	if Duel.GetPossibleOperationInfo then
		local ex2,g2,gc2,dp2,dv2=Duel.GetPossibleOperationInfo(ev,cat)
		if ex2 and ((dv2 and (dv2&loc)~=0) or (g2 and g2:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	end
	return false
end
function s.discon(e,tp,eg,ep,ev,re,r,rp)
	if e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) or not Duel.IsChainDisablable(ev) then return false end
	if re:IsHasCategory(CATEGORY_SEARCH) or re:IsHasCategory(CATEGORY_DECKDES) or re:IsHasCategory(CATEGORY_DRAW) then return true end
	return s.has(ev,CATEGORY_TOHAND,LOCATION_DECK) or s.has(ev,CATEGORY_SPECIAL_SUMMON,LOCATION_DECK) or s.has(ev,CATEGORY_TOGRAVE,LOCATION_DECK)
end
function s.discost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() end
	Duel.SendtoGrave(c,REASON_COST+REASON_DISCARD)
end
function s.distg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_DISABLE,eg,1,0,0)
end
function s.disop(e,tp,eg,ep,ev,re,r,rp)
	Duel.NegateEffect(ev)
end
`,wn=`--플라워캣 (공용): 드로우 페이즈 이외에 메인 덱에서 카드가 패에 들어갔을 경우, 패에서 묘지로 보내고 이 턴 서로 덱에서 패에 넣을 수 없게
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_TO_HAND)
	e1:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,id)
	e1:SetCondition(s.con)
	e1:SetCost(s.cost)
	e1:SetOperation(s.op)
	c:RegisterEffect(e1)
end
function s.cfilter(c) return c:IsPreviousLocation(LOCATION_DECK) end
function s.con(e,tp,eg,ep,ev,re,r,rp)
	return Duel.GetCurrentPhase()~=PHASE_DRAW and eg:IsExists(s.cfilter,1,e:GetHandler())
end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToGraveAsCost() end
	Duel.SendtoGrave(c,REASON_COST)
end
function s.op(e,tp,eg,ep,ev,re,r,rp)
	local e1=Effect.CreateEffect(e:GetHandler())
	e1:SetType(EFFECT_TYPE_FIELD)
	e1:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e1:SetCode(EFFECT_CANNOT_TO_HAND)
	e1:SetTargetRange(1,1)
	e1:SetTarget(aux.TargetBoolFunction(Card.IsLocation,LOCATION_DECK))
	e1:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e1,tp)
	--드로우도 "덱에서 패에 넣기"이므로 막는다
	local e2=Effect.CreateEffect(e:GetHandler())
	e2:SetType(EFFECT_TYPE_FIELD)
	e2:SetProperty(EFFECT_FLAG_PLAYER_TARGET)
	e2:SetCode(EFFECT_CANNOT_DRAW)
	e2:SetTargetRange(1,1)
	e2:SetReset(RESET_PHASE+PHASE_END)
	Duel.RegisterEffect(e2,tp)
end
`,zn=`--라우트 (공용): 상대 메인 페이즈에 패에서 묘지로 보내고, 상대 필드의 앞면 효과 몬스터 1장의 효과를 턴 종료시까지 무효
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_DISABLE)
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_FREE_CHAIN)
	e1:SetProperty(EFFECT_FLAG_CARD_TARGET)
	e1:SetRange(LOCATION_HAND)
	e1:SetHintTiming(0,TIMINGS_CHECK_MONSTER+TIMING_MAIN_END)
	e1:SetCondition(function(e,tp) return Duel.GetTurnPlayer()~=tp and Duel.IsMainPhase() end)
	e1:SetCost(s.cost)
	e1:SetTarget(s.tg)
	e1:SetOperation(s.op)
	c:RegisterEffect(e1)
end
function s.filter(c) return c:IsFaceup() and c:IsType(TYPE_EFFECT) and not c:IsDisabled() end
function s.cost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsAbleToGraveAsCost() end
	Duel.SendtoGrave(c,REASON_COST)
end
function s.tg(e,tp,eg,ep,ev,re,r,rp,chk,chkc)
	if chkc then return chkc:IsLocation(LOCATION_MZONE) and chkc:IsControler(1-tp) and s.filter(chkc) end
	if chk==0 then return Duel.IsExistingTarget(s.filter,tp,0,LOCATION_MZONE,1,nil) end
	Duel.Hint(HINT_SELECTMSG,tp,HINTMSG_NEGATE)
	local g=Duel.SelectTarget(tp,s.filter,tp,0,LOCATION_MZONE,1,1,nil)
	Duel.SetOperationInfo(0,CATEGORY_DISABLE,g,1,0,0)
end
function s.op(e,tp,eg,ep,ev,re,r,rp)
	local tc=Duel.GetFirstTarget()
	if tc and tc:IsRelateToEffect(e) and tc:IsFaceup() and tc:IsControler(1-tp) and not tc:IsDisabled() then
		Orika.NegateCard(e:GetHandler(),tc)
	end
end
`,Xn=`--벨 (공용): 묘지의 카드를 패/덱/엑스트라 덱에 넣기, 묘지의 몬스터 특수 소환, 묘지의 카드 제외를 포함하는 효과가 발동했을 때, 패에서 버리고 그 발동 무효
Duel.LoadScript("orika.lua")
local s,id=GetID()
function s.initial_effect(c)
	local e1=Effect.CreateEffect(c)
	e1:SetDescription(aux.Stringid(id,0))
	e1:SetCategory(CATEGORY_NEGATE)
	e1:SetType(EFFECT_TYPE_QUICK_O)
	e1:SetCode(EVENT_CHAINING)
	e1:SetProperty(EFFECT_FLAG_DAMAGE_STEP+EFFECT_FLAG_DAMAGE_CAL)
	e1:SetRange(LOCATION_HAND)
	e1:SetCountLimit(1,id)
	e1:SetCondition(s.negcon)
	e1:SetCost(s.negcost)
	e1:SetTarget(s.negtg)
	e1:SetOperation(s.negop)
	c:RegisterEffect(e1)
end
function s.has(ev,cat,loc)
	local ex,g,gc,dp,dv=Duel.GetOperationInfo(ev,cat)
	if ex and ((dv and (dv&loc)~=0) or (g and g:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	if Duel.GetPossibleOperationInfo then
		local ex2,g2,gc2,dp2,dv2=Duel.GetPossibleOperationInfo(ev,cat)
		if ex2 and ((dv2 and (dv2&loc)~=0) or (g2 and g2:IsExists(Card.IsLocation,1,nil,loc))) then return true end
	end
	return false
end
function s.negcon(e,tp,eg,ep,ev,re,r,rp)
	if e:GetHandler():IsStatus(STATUS_BATTLE_DESTROYED) or not Duel.IsChainNegatable(ev) then return false end
	local G=LOCATION_GRAVE
	return s.has(ev,CATEGORY_TOHAND,G) or s.has(ev,CATEGORY_TODECK,G) or s.has(ev,CATEGORY_TOEXTRA,G)
		or s.has(ev,CATEGORY_SPECIAL_SUMMON,G) or s.has(ev,CATEGORY_REMOVE,G) or s.has(ev,CATEGORY_LEAVE_GRAVE,G)
		or re:IsHasCategory(CATEGORY_LEAVE_GRAVE)
end
function s.negcost(e,tp,eg,ep,ev,re,r,rp,chk)
	local c=e:GetHandler()
	if chk==0 then return c:IsDiscardable() end
	Duel.SendtoGrave(c,REASON_COST+REASON_DISCARD)
end
function s.negtg(e,tp,eg,ep,ev,re,r,rp,chk)
	if chk==0 then return true end
	Duel.SetOperationInfo(0,CATEGORY_NEGATE,eg,1,0,0)
end
function s.negop(e,tp,eg,ep,ev,re,r,rp)
	Duel.NegateActivation(ev)
end
`,Wn=`-- 오리카 공용 상수와 함수. 각 카드 스크립트가 Duel.LoadScript("orika.lua")로 불러온다.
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
`;const g={DECK:1,HAND:2,MZONE:4,SZONE:8,GRAVE:16,REMOVED:32,EXTRA:64,OVERLAY:128,FZONE:256,PZONE:512},P={FACEUP_ATTACK:1,FACEDOWN_ATTACK:2,FACEUP_DEFENSE:4,FACEDOWN_DEFENSE:8};var Qn=Object.defineProperty,jn=(t,e,n)=>e in t?Qn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,ia=(t,e,n)=>jn(t,typeof e!="symbol"?e+"":e,n),oa=Uint8Array.fromBase64||(()=>{for(var t=new Uint8Array(128),e=0;e<64;e++)t[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return n=>{for(var r=n.length,a=new Uint8Array((r-(n[r-1]=="=")-(n[r-2]=="="))*3/4|0),o=0,c=0;o<r;){var i=t[n.charCodeAt(o++)],f=t[n.charCodeAt(o++)],E=t[n.charCodeAt(o++)],C=t[n.charCodeAt(o++)];a[c++]=i<<2|f>>4,a[c++]=f<<4|E>>2,a[c++]=E<<6|C}return a}})();function oe(t,e){t.setUint32(0,e.code??0,!0),t.setUint32(4,e.alias??0,!0),e.ptrSize===4?(t.setUint32(8,e.setcodes??0,!0),t.setUint32(12,e.type??0,!0),t.setUint32(16,e.level??0,!0),t.setUint32(20,e.attribute??0,!0),t.setBigUint64(24,e.race??0n,!0),t.setInt32(32,e.attack??0,!0),t.setInt32(36,e.defense??0,!0),t.setUint32(40,e.lscale??0,!0),t.setUint32(44,e.rscale??0,!0),t.setUint32(48,e.link_marker??0,!0)):(t.setBigUint64(8,e.setcodes??0n,!0),t.setUint32(16,e.type??0,!0),t.setUint32(20,e.level??0,!0),t.setUint32(24,e.attribute??0,!0),t.setBigUint64(32,e.race??0n,!0),t.setInt32(40,e.attack??0,!0),t.setInt32(44,e.defense??0,!0),t.setUint32(48,e.lscale??0,!0),t.setUint32(52,e.rscale??0,!0),t.setUint32(56,e.link_marker??0,!0))}function le(t,e){t.setBigUint64(0,e.seed[0],!0),t.setBigUint64(8,e.seed[1],!0),t.setBigUint64(16,e.seed[2],!0),t.setBigUint64(24,e.seed[3],!0),t.setBigUint64(32,e.flags,!0),t.setUint32(40,e.team1.startingLP,!0),t.setUint32(44,e.team1.startingDrawCount,!0),t.setUint32(48,e.team1.drawCountPerTurn,!0),t.setUint32(52,e.team2.startingLP,!0),t.setUint32(56,e.team2.startingDrawCount,!0),t.setUint32(60,e.team2.drawCountPerTurn,!0),e.ptrSize===4?(t.setUint32(64,e.cardReader,!0),t.setUint32(68,e.cardReaderPayload,!0),t.setUint32(72,e.scriptReader,!0),t.setUint32(76,e.scriptReaderPayload,!0),t.setUint32(80,e.errorHandler,!0),t.setUint32(84,e.errorHandlerPayload,!0),t.setUint32(88,e.cardReaderDone,!0),t.setUint32(92,e.cardReaderDonePayload,!0),t.setUint8(96,e.enableUnsafeLibraries?1:0)):(t.setBigUint64(64,e.cardReader,!0),t.setBigUint64(72,e.cardReaderPayload,!0),t.setBigUint64(80,e.scriptReader,!0),t.setBigUint64(88,e.scriptReaderPayload,!0),t.setBigUint64(96,e.errorHandler,!0),t.setBigUint64(104,e.errorHandlerPayload,!0),t.setBigUint64(112,e.cardReaderDone,!0),t.setBigUint64(120,e.cardReaderDonePayload,!0),t.setUint8(128,e.enableUnsafeLibraries?1:0))}function se(t,e){t.setUint8(0,e.team),t.setUint8(1,e.duelist),t.setUint32(4,e.code,!0),t.setUint8(8,e.controller),t.setUint32(12,e.location,!0),t.setUint32(16,e.sequence,!0),t.setUint32(20,e.position,!0)}var Lt=class Ut{static from(e){return new Ut(new DataView(e,0,e.byteLength))}constructor(e,n){this.view=e,this.off=n??0}get avail(){return this.view.byteLength-this.off}reset(){this.off=0}sub(e){if(this.avail<e)throw new Error("eof");let n=new Ut(new DataView(this.view.buffer,this.view.byteOffset+this.off,e),0);return this.off+=e,n}bytes(e){if(this.avail<e)throw new Error("eof");let n=this.view.buffer.slice(this.view.byteOffset+this.off,this.view.byteOffset+this.off+e);return this.off+=e,new Uint8Array(n)}u8(){if(this.avail<1)throw new Error("eof");let e=this.view.getUint8(this.off);return this.off+=1,e}i8(){if(this.avail<1)throw new Error("eof");let e=this.view.getInt8(this.off);return this.off+=1,e}u16(){if(this.avail<2)throw new Error("eof");let e=this.view.getUint16(this.off,!0);return this.off+=2,e}i16(){if(this.avail<2)throw new Error("eof");let e=this.view.getInt16(this.off,!0);return this.off+=2,e}u32(){if(this.avail<4)throw new Error("eof");let e=this.view.getUint32(this.off,!0);return this.off+=4,e}i32(){if(this.avail<4)throw new Error("eof");let e=this.view.getInt32(this.off,!0);return this.off+=4,e}u64(){if(this.avail<8)throw new Error("eof");let e=this.view.getBigUint64(this.off,!0);return this.off+=8,e}i64(){if(this.avail<8)throw new Error("eof");let e=this.view.getBigInt64(this.off,!0);return this.off+=8,e}},vt=class{constructor(t=64,e=!1){this.buffer=new Uint8Array(t),this.view=new DataView(this.buffer.buffer),this.off=0,this.aligned=e}get(t=0){return t>0&&this.align(t),this.buffer.slice(0,this.off)}align(t){let e=(t-this.off%t)%t;this.grow(e),this.off+=e}grow(t){if(this.off+t<=this.buffer.byteLength)return;let e=new Uint8Array(this.buffer.byteLength*2);e.set(this.buffer,0),this.buffer=e,this.view=new DataView(this.buffer.buffer)}bytes(t){t instanceof ArrayBuffer?(this.grow(t.byteLength),this.buffer.set(new Uint8Array(t),this.off),this.off+=t.byteLength):(this.grow(t.length),this.buffer.set(t,this.off),this.off+=t.length)}u8(t){return this.grow(1),this.view.setUint8(this.off,t),this.off+=1,this}i8(t){return this.grow(1),this.view.setInt8(this.off,t),this.off+=1,this}u16(t){return this.aligned&&this.align(2),this.grow(2),this.view.setUint16(this.off,t,!0),this.off+=2,this}i16(t){return this.aligned&&this.align(2),this.grow(2),this.view.setInt16(this.off,t,!0),this.off+=2,this}u32(t){return this.aligned&&this.align(4),this.grow(4),this.view.setUint32(this.off,t,!0),this.off+=4,this}i32(t){return this.aligned&&this.align(4),this.grow(4),this.view.setInt32(this.off,t,!0),this.off+=4,this}u64(t){return this.aligned&&this.align(8),this.grow(8),this.view.setBigUint64(this.off,t,!0),this.off+=8,this}i64(t){return this.aligned&&this.align(8),this.grow(8),this.view.setBigInt64(this.off,t,!0),this.off+=8,this}},mt={END:0,WAITING:1,CONTINUE:2},Q={FACEUP_ATTACK:1,FACEDOWN_ATTACK:2,FACEUP_DEFENSE:4,FACEDOWN_DEFENSE:8,FACEUP:5,FACEDOWN:10,ATTACK:3,DEFENSE:12},z={DECK:1,HAND:2,MZONE:4,SZONE:8,GRAVE:16,REMOVED:32,EXTRA:64,OVERLAY:128,FZONE:256,PZONE:512,ONFIELD:12,ALL:1023},Z={MONSTER:1,SPELL:2,TRAP:4,NORMAL:16,EFFECT:32,FUSION:64,RITUAL:128,TRAPMONSTER:256,SPIRIT:512,UNION:1024,GEMINI:2048,TUNER:4096,SYNCHRO:8192,TOKEN:16384,MAXIMUM:32768,QUICKPLAY:65536,CONTINUOUS:131072,EQUIP:262144,FIELD:524288,COUNTER:1048576,FLIP:2097152,TOON:4194304,XYZ:8388608,PENDULUM:16777216,SPSUMMON:33554432,LINK:67108864},At={EARTH:1,WATER:2,FIRE:4,WIND:8,LIGHT:16,DARK:32,DIVINE:64},V={WARRIOR:0x1n,SPELLCASTER:0x2n,FAIRY:0x4n,FIEND:0x8n,ZOMBIE:0x10n,MACHINE:0x20n,AQUA:0x40n,PYRO:0x80n,ROCK:0x100n,WINGEDBEAST:0x200n,PLANT:0x400n,INSECT:0x800n,THUNDER:0x1000n,DRAGON:0x2000n,BEAST:0x4000n,BEASTWARRIOR:0x8000n,DINOSAUR:0x10000n,FISH:0x20000n,SEASERPENT:0x40000n,REPTILE:0x80000n,PSYCHIC:0x100000n,DIVINE:0x200000n,CREATORGOD:0x400000n,WYRM:0x800000n,CYBERSE:0x1000000n,ILLUSION:0x2000000n,CYBORG:0x4000000n,MAGICALKNIGHT:0x8000000n,HIGHDRAGON:0x10000000n,OMEGAPSYCHIC:0x20000000n,CELESTIALWARRIOR:0x40000000n,GALAXY:0x80000000n},Ct={BOTTOM_LEFT:1,BOTTOM:2,BOTTOM_RIGHT:4,LEFT:8,RIGHT:32,TOP_LEFT:64,TOP:128,TOP_RIGHT:256},bt={SCISSORS:1,ROCK:2,PAPER:3},D={TEST_MODE:0x01n,ATTACK_FIRST_TURN:0x02n,USE_TRAPS_IN_NEW_CHAIN:0x04n,SIX_STEP_BATLLE_STEP:0x08n,PSEUDO_SHUFFLE:0x10n,TRIGGER_WHEN_PRIVATE_KNOWLEDGE:0x20n,SIMPLE_AI:0x40n,RELAY:0x80n,OBSOLETE_IGNITION:0x100n,FIRST_TURN_DRAW:0x200n,ONE_FACEUP_FIELD:0x400n,PZONE:0x800n,SEPARATE_PZONE:0x1000n,EMZONE:0x2000n,FSX_MMZONE:0x4000n,TRAP_MONSTERS_NOT_USE_ZONE:0x8000n,RETURN_TO_DECK_TRIGGERS:0x10000n,TRIGGER_ONLY_IN_LOCATION:0x20000n,SPSUMMON_ONCE_OLD_NEGATE:0x40000n,CANNOT_SUMMON_OATH_OLD:0x80000n,NO_STANDBY_PHASE:0x100000n,NO_MAIN_PHASE_2:0x200000n,THREE_COLUMNS_FIELD:0x400000n,DRAW_UNTIL_5:0x800000n,NO_HAND_LIMIT:0x1000000n,UNLIMITED_SUMMONS:0x2000000n,INVERTED_QUICK_PRIORITY:0x4000000n,EQUIP_NOT_SENT_IF_MISSING_TARGET:0x8000000n,ZERO_ATK_DESTROYED:0x10000000n,STORE_ATTACK_REPLAYS:0x20000000n,SINGLE_CHAIN_IN_DAMAGE_SUBSTEP:0x40000000n,CAN_REPOS_IF_NON_SUMPLAYER:0x80000000n,TCG_SEGOC_NONPUBLIC:0x100000000n,TCG_SEGOC_FIRSTTRIGGER:0x200000000n},Wt={...D,MODE_MR1:D.OBSOLETE_IGNITION|D.FIRST_TURN_DRAW|D.ONE_FACEUP_FIELD|D.SPSUMMON_ONCE_OLD_NEGATE|D.RETURN_TO_DECK_TRIGGERS|D.CANNOT_SUMMON_OATH_OLD},$n={...Wt,MODE_SPEED:D.THREE_COLUMNS_FIELD|D.NO_MAIN_PHASE_2|D.TRIGGER_ONLY_IN_LOCATION,MODE_RUSH:D.THREE_COLUMNS_FIELD|D.NO_MAIN_PHASE_2|D.NO_STANDBY_PHASE|D.FIRST_TURN_DRAW|D.INVERTED_QUICK_PRIORITY|D.DRAW_UNTIL_5|D.NO_HAND_LIMIT|D.UNLIMITED_SUMMONS|D.TRIGGER_ONLY_IN_LOCATION,MODE_GOAT:Wt.MODE_MR1|D.USE_TRAPS_IN_NEW_CHAIN|D.SIX_STEP_BATLLE_STEP|D.TRIGGER_WHEN_PRIVATE_KNOWLEDGE|D.EQUIP_NOT_SENT_IF_MISSING_TARGET|D.ZERO_ATK_DESTROYED|D.STORE_ATTACK_REPLAYS|D.SINGLE_CHAIN_IN_DAMAGE_SUBSTEP|D.CAN_REPOS_IF_NON_SUMPLAYER|D.TCG_SEGOC_NONPUBLIC|D.TCG_SEGOC_FIRSTTRIGGER,MODE_MR2:D.FIRST_TURN_DRAW|D.ONE_FACEUP_FIELD|D.SPSUMMON_ONCE_OLD_NEGATE|D.RETURN_TO_DECK_TRIGGERS|D.CANNOT_SUMMON_OATH_OLD,MODE_MR3:D.PZONE|D.SEPARATE_PZONE|D.SPSUMMON_ONCE_OLD_NEGATE|D.RETURN_TO_DECK_TRIGGERS|D.CANNOT_SUMMON_OATH_OLD,MODE_MR4:D.PZONE|D.EMZONE|D.SPSUMMON_ONCE_OLD_NEGATE|D.RETURN_TO_DECK_TRIGGERS|D.CANNOT_SUMMON_OATH_OLD,MODE_MR5:D.PZONE|D.EMZONE|D.FSX_MMZONE|D.TRAP_MONSTERS_NOT_USE_ZONE|D.TRIGGER_ONLY_IN_LOCATION},y=$n,Gt={ERROR:0,FROM_SCRIPT:1,FOR_DEBUG:2,UNDEFINED:3},F={CODE:1,POSITION:2,ALIAS:4,TYPE:8,LEVEL:16,RANK:32,ATTRIBUTE:64,RACE:128,ATTACK:256,DEFENSE:512,BASE_ATTACK:1024,BASE_DEFENSE:2048,REASON:4096,REASON_CARD:8192,EQUIP_CARD:16384,TARGET_CARD:32768,OVERLAY_CARD:65536,COUNTERS:131072,OWNER:262144,STATUS:524288,IS_PUBLIC:1048576,LSCALE:2097152,RSCALE:4194304,LINK:8388608,IS_HIDDEN:16777216,COVER:33554432},ot={OCG:1,TCG:2,ANIME:4,ILLEGAL:8,VIDEO_GAME:16,CUSTOM:32,SPEED:64,PRERELEASE:256,RUSH:512,LEGEND:1024,HIDDEN:4096},Et={DRAW:1,STANDBY:2,MAIN1:4,BATTLE_START:8,BATTLE_STEP:16,DAMAGE:32,DAMAGE_CAL:64,BATTLE:128,MAIN2:256,END:512},lt={EVENT:1,MESSAGE:2,SELECTMSG:3,OPSELECTED:4,EFFECT:5,RACE:6,ATTRIB:7,CODE:8,NUMBER:9,CARD:10,ZONE:11},q={DRAW_PHASE:1,STANDBY_PHASE:2,MAIN_END:4,BATTLE_START:8,BATTLE_END:16,END_PHASE:32,SUMMON:64,SPSUMMON:128,FLIPSUMMON:256,MSET:512,SSET:1024,POS_CHANGE:2048,ATTACK:4096,DAMAGE_STEP:8192,DAMAGE_CAL:16384,CHAIN_END:32768,DRAW:65536,DAMAGE:131072,RECOVER:262144,DESTROY:524288,REMOVE:1048576,TOHAND:2097152,TODECK:4194304,TOGRAVE:8388608,BATTLE_PHASE:16777216,EQUIP:33554432,BATTLE_STEP_END:67108864,BATTLED:134217728};function Ee(t){let e={};for(;t.avail>0;){let n=t.u16();if(n===0)return null;if(n<4)break;let r=t.u32();if(n-=4,r===2147483648)break;if(r===F.CODE&&n===4)e.code=t.u32();else if(r===F.POSITION&&n===4)e.position=t.u32();else if(r===F.ALIAS&&n===4)e.alias=t.u32();else if(r===F.LEVEL&&n===4)e.level=t.u32();else if(r===F.RANK&&n===4)e.rank=t.u32();else if(r===F.ATTRIBUTE&&n===4)e.attribute=t.u32();else if(r===F.RACE&&n===8)e.race=t.u64();else if(r===F.ATTACK&&n===4)e.attack=t.u32();else if(r===F.DEFENSE&&n===4)e.defense=t.u32();else if(r===F.BASE_ATTACK&&n===4)e.baseAttack=t.u32();else if(r===F.BASE_DEFENSE&&n===4)e.baseDefense=t.u32();else if(r===F.REASON&&n===4)e.reason=t.u32();else if(r===F.COVER&&n===4)e.cover=t.u32();else if(r===F.REASON_CARD&&n===10){let a=k(t);Mt(a)||(e.reasonCard=a)}else if(r===F.EQUIP_CARD&&n===10){let a=k(t);Mt(a)||(e.equipCard=a)}else if(r===F.TARGET_CARD&&n>=4){e.targetCards=[];let a=t.u32();for(let o=0;o<a;o++){let c=k(t);Mt(c)||e.targetCards.push(c)}}else if(r===F.OVERLAY_CARD&&n>=4){e.overlayCards=[];let a=t.u32();for(let o=0;o<a;o++)e.overlayCards.push(t.u32())}else if(r===F.COUNTERS&&n>=4){e.counters={};let a=t.u32();for(let o=0;o<a;o++){let c=t.u16(),i=t.u16();e.counters[i]=c}}else if(r===F.OWNER&&n===1)e.owner=t.u8();else if(r===F.STATUS&&n===4)e.status=t.u32();else if(r===F.IS_PUBLIC&&n===1)e.isPublic=!!t.u8();else if(r===F.RSCALE&&n===4)e.rightScale=t.u32();else if(r===F.LSCALE&&n===4)e.leftScale=t.u32();else if(r===F.IS_HIDDEN&&n===1)e.isHidden=!!t.u8();else if(r===F.LINK&&n===8){let a=t.u32(),o=t.u32();e.link={rating:a,marker:o}}}return e}function Jn(t){t.u32();let e=[];for(;t.avail>0;)e.push(Ee(t));return e}function ue(t){return{flags:BigInt(t.u32()),players:Array.from({length:2},()=>({lp:t.u32(),monsters:Array.from({length:7},()=>t.u8()!=0?{position:t.u8(),materials:t.u32()}:null),spells:Array.from({length:8},()=>t.u8()!=0?{position:t.u8(),materials:t.u32()}:null),deck_size:t.u32(),hand_size:t.u32(),grave_size:t.u32(),banish_size:t.u32(),extra_size:t.u32(),extra_faceup_count:t.u32()})),chain:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t),triggering_controller:t.u8(),triggering_location:t.u8(),triggering_sequence:t.u32(),description:t.u64()}))}}var tr=(t=>(t[t.NORMAL=0]="NORMAL",t[t.RESOLVE=1]="RESOLVE",t[t.RESET=2]="RESET",t))(tr||{}),er=(t=>(t[t.TURN=1]="TURN",t[t.CARD=2]="CARD",t[t.RACE=3]="RACE",t[t.ATTRIBUTE=4]="ATTRIBUTE",t[t.NUMBER=5]="NUMBER",t[t.DESC_ADD=6]="DESC_ADD",t[t.DESC_REMOVE=7]="DESC_REMOVE",t))(er||{}),nr=(t=>(t[t.DESC_ADD=6]="DESC_ADD",t[t.DESC_REMOVE=7]="DESC_REMOVE",t))(nr||{}),m=(t=>(t[t.RETRY=1]="RETRY",t[t.HINT=2]="HINT",t[t.WAITING=3]="WAITING",t[t.START=4]="START",t[t.WIN=5]="WIN",t[t.UPDATE_DATA=6]="UPDATE_DATA",t[t.UPDATE_CARD=7]="UPDATE_CARD",t[t.REQUEST_DECK=8]="REQUEST_DECK",t[t.SELECT_BATTLECMD=10]="SELECT_BATTLECMD",t[t.SELECT_IDLECMD=11]="SELECT_IDLECMD",t[t.SELECT_EFFECTYN=12]="SELECT_EFFECTYN",t[t.SELECT_YESNO=13]="SELECT_YESNO",t[t.SELECT_OPTION=14]="SELECT_OPTION",t[t.SELECT_CARD=15]="SELECT_CARD",t[t.SELECT_CHAIN=16]="SELECT_CHAIN",t[t.SELECT_PLACE=18]="SELECT_PLACE",t[t.SELECT_POSITION=19]="SELECT_POSITION",t[t.SELECT_TRIBUTE=20]="SELECT_TRIBUTE",t[t.SORT_CHAIN=21]="SORT_CHAIN",t[t.SELECT_COUNTER=22]="SELECT_COUNTER",t[t.SELECT_SUM=23]="SELECT_SUM",t[t.SELECT_DISFIELD=24]="SELECT_DISFIELD",t[t.SORT_CARD=25]="SORT_CARD",t[t.SELECT_UNSELECT_CARD=26]="SELECT_UNSELECT_CARD",t[t.CONFIRM_DECKTOP=30]="CONFIRM_DECKTOP",t[t.CONFIRM_CARDS=31]="CONFIRM_CARDS",t[t.SHUFFLE_DECK=32]="SHUFFLE_DECK",t[t.SHUFFLE_HAND=33]="SHUFFLE_HAND",t[t.REFRESH_DECK=34]="REFRESH_DECK",t[t.SWAP_GRAVE_DECK=35]="SWAP_GRAVE_DECK",t[t.SHUFFLE_SET_CARD=36]="SHUFFLE_SET_CARD",t[t.REVERSE_DECK=37]="REVERSE_DECK",t[t.DECK_TOP=38]="DECK_TOP",t[t.SHUFFLE_EXTRA=39]="SHUFFLE_EXTRA",t[t.NEW_TURN=40]="NEW_TURN",t[t.NEW_PHASE=41]="NEW_PHASE",t[t.CONFIRM_EXTRATOP=42]="CONFIRM_EXTRATOP",t[t.MOVE=50]="MOVE",t[t.POS_CHANGE=53]="POS_CHANGE",t[t.SET=54]="SET",t[t.SWAP=55]="SWAP",t[t.FIELD_DISABLED=56]="FIELD_DISABLED",t[t.SUMMONING=60]="SUMMONING",t[t.SUMMONED=61]="SUMMONED",t[t.SPSUMMONING=62]="SPSUMMONING",t[t.SPSUMMONED=63]="SPSUMMONED",t[t.FLIPSUMMONING=64]="FLIPSUMMONING",t[t.FLIPSUMMONED=65]="FLIPSUMMONED",t[t.CHAINING=70]="CHAINING",t[t.CHAINED=71]="CHAINED",t[t.CHAIN_SOLVING=72]="CHAIN_SOLVING",t[t.CHAIN_SOLVED=73]="CHAIN_SOLVED",t[t.CHAIN_END=74]="CHAIN_END",t[t.CHAIN_NEGATED=75]="CHAIN_NEGATED",t[t.CHAIN_DISABLED=76]="CHAIN_DISABLED",t[t.CARD_SELECTED=80]="CARD_SELECTED",t[t.RANDOM_SELECTED=81]="RANDOM_SELECTED",t[t.BECOME_TARGET=83]="BECOME_TARGET",t[t.DRAW=90]="DRAW",t[t.DAMAGE=91]="DAMAGE",t[t.RECOVER=92]="RECOVER",t[t.EQUIP=93]="EQUIP",t[t.LPUPDATE=94]="LPUPDATE",t[t.CARD_TARGET=96]="CARD_TARGET",t[t.CANCEL_TARGET=97]="CANCEL_TARGET",t[t.PAY_LPCOST=100]="PAY_LPCOST",t[t.ADD_COUNTER=101]="ADD_COUNTER",t[t.REMOVE_COUNTER=102]="REMOVE_COUNTER",t[t.ATTACK=110]="ATTACK",t[t.BATTLE=111]="BATTLE",t[t.ATTACK_DISABLED=112]="ATTACK_DISABLED",t[t.DAMAGE_STEP_START=113]="DAMAGE_STEP_START",t[t.DAMAGE_STEP_END=114]="DAMAGE_STEP_END",t[t.MISSED_EFFECT=120]="MISSED_EFFECT",t[t.BE_CHAIN_TARGET=121]="BE_CHAIN_TARGET",t[t.CREATE_RELATION=122]="CREATE_RELATION",t[t.RELEASE_RELATION=123]="RELEASE_RELATION",t[t.TOSS_COIN=130]="TOSS_COIN",t[t.TOSS_DICE=131]="TOSS_DICE",t[t.ROCK_PAPER_SCISSORS=132]="ROCK_PAPER_SCISSORS",t[t.HAND_RES=133]="HAND_RES",t[t.ANNOUNCE_RACE=140]="ANNOUNCE_RACE",t[t.ANNOUNCE_ATTRIB=141]="ANNOUNCE_ATTRIB",t[t.ANNOUNCE_CARD=142]="ANNOUNCE_CARD",t[t.ANNOUNCE_NUMBER=143]="ANNOUNCE_NUMBER",t[t.CARD_HINT=160]="CARD_HINT",t[t.TAG_SWAP=161]="TAG_SWAP",t[t.RELOAD_FIELD=162]="RELOAD_FIELD",t[t.AI_NAME=163]="AI_NAME",t[t.SHOW_HINT=164]="SHOW_HINT",t[t.PLAYER_HINT=165]="PLAYER_HINT",t[t.MATCH_KILL=170]="MATCH_KILL",t[t.CUSTOM_MSG=180]="CUSTOM_MSG",t[t.REMOVE_CARDS=190]="REMOVE_CARDS",t))(m||{});function k(t){let e=t.u8(),n=t.u8(),r=t.u32(),a=t.u32();return n&z.OVERLAY?{controller:e,location:n&-129,sequence:r,position:Q.FACEUP_ATTACK,overlay_sequence:a}:{controller:e,location:n,sequence:r,position:a}}function Mt(t){return!t.controller&&!t.location&&!t.sequence&&!t.position&&!t.overlay_sequence}function rr(t){let e=t.u8();switch(e){case 1:return{type:e};case 2:return{type:e,hint_type:t.u8(),player:t.u8(),hint:t.avail>4?t.u64():BigInt(t.u32())};case 5:return{type:e,player:t.u8(),reason:t.u8()};case 10:return{type:e,player:t.u8(),chains:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32(),description:t.u64(),client_mode:t.u8()})),attacks:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u8(),can_direct:t.u8()!=0})),to_m2:t.u8()!=0,to_ep:t.u8()!=0};case 11:return{type:e,player:t.u8(),summons:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()})),special_summons:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()})),pos_changes:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u8()})),monster_sets:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()})),spell_sets:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()})),activates:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32(),description:t.u64(),client_mode:t.u8()})),to_bp:t.u8()!=0,to_ep:t.u8()!=0,shuffle:t.u8()!=0};case 12:return{type:e,player:t.u8(),code:t.u32(),...k(t),description:t.u64()};case 13:return{type:e,player:t.u8(),description:t.u64()};case 14:return{type:e,player:t.u8(),options:Array.from({length:t.u8()},()=>t.u64())};case 15:return{type:e,player:t.u8(),can_cancel:t.u8()!=0,min:t.u32(),max:t.u32(),selects:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t)}))};case 16:return{type:e,player:t.u8(),spe_count:t.u8(),forced:t.u8()!=0,hint_timing:t.u32(),hint_timing_other:t.u32(),selects:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t),description:t.u64(),client_mode:t.u8()}))};case 18:return{type:e,player:t.u8(),count:t.u8(),field_mask:t.u32()};case 19:return{type:e,player:t.u8(),code:t.u32(),positions:t.u8()};case 20:return{type:e,player:t.u8(),can_cancel:t.u8()!=0,min:t.u32(),max:t.u32(),selects:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32(),release_param:t.u8()}))};case 21:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u32(),sequence:t.u32()}))};case 22:return{type:e,player:t.u8(),counter_type:t.u16(),count:t.u16(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u8(),count:t.u16()}))};case 23:return{type:e,player:t.u8(),select_max:t.u8(),amount:t.u32(),min:t.u32(),max:t.u32(),selects_must:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t),amount:t.u32()})),selects:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t),amount:t.u32()}))};case 24:return{type:e,player:t.u8(),count:t.u8(),field_mask:t.u32()};case 25:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u32(),sequence:t.u32()}))};case 26:return{type:e,player:t.u8(),can_finish:t.u8()!=0,can_cancel:t.u8()!=0,min:t.u32(),max:t.u32(),select_cards:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t)})),unselect_cards:Array.from({length:t.u32()},()=>({code:t.u32(),...k(t)}))};case 30:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()}))};case 31:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()}))};case 32:return{type:e,player:t.u8()};case 33:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>t.u32())};case 34:return{type:e};case 35:return{type:e,player:t.u8(),prev_extra_size:t.u32(),returned_to_extra:(()=>{let n=[],r=t.bytes(t.u32());for(let a=0;a<r.length*8;a++)r[Math.floor(a/8)]&1<<a%8&&n.push(a);return n})()};case 36:return{type:e,location:t.u8(),cards:(()=>{let n=t.u8(),r=Array.from({length:n},o=>k(t)),a=Array.from({length:n},o=>k(t));return Array.from({length:n},(o,c)=>({from:r[c],to:a[c]}))})()};case 37:return{type:e};case 38:return{type:e,player:t.u8(),count:t.u32(),code:t.u32(),position:t.u32()};case 39:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>t.u32())};case 40:return{type:e,player:t.u8()};case 41:return{type:e,phase:t.u16()};case 42:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>({code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u32()}))};case 50:return{type:e,card:t.u32(),from:k(t),to:k(t),reason:t.u32()};case 53:return{type:e,code:t.u32(),controller:t.u8(),location:t.u8(),sequence:t.u8(),prev_position:t.u8(),position:t.u8()};case 54:return{type:e,code:t.u32(),...k(t)};case 55:return{type:e,card1:{code:t.u32(),...k(t)},card2:{code:t.u32(),...k(t)}};case 56:return{type:e,field_mask:t.u32()};case 60:return{type:e,code:t.u32(),...k(t)};case 61:return{type:e};case 62:return{type:e,code:t.u32(),...k(t)};case 63:return{type:e};case 64:return{type:e,code:t.u32(),...k(t)};case 65:return{type:e};case 70:return{type:e,code:t.u32(),...k(t),triggering_controller:t.u8(),triggering_location:t.u8(),triggering_sequence:t.u32(),description:t.u64(),chain_size:t.u32()};case 71:return{type:e,chain_size:t.u8()};case 72:return{type:e,chain_size:t.u8()};case 73:return{type:e,chain_size:t.u8()};case 74:return{type:e};case 75:return{type:e,chain_size:t.u8()};case 76:return{type:e,chain_size:t.u8()};case 80:return{type:e,cards:Array.from({length:t.u32()},()=>k(t))};case 81:return{type:e,player:t.u8(),cards:Array.from({length:t.u32()},()=>k(t))};case 83:return{type:e,cards:Array.from({length:t.u32()},()=>k(t))};case 90:return{type:e,player:t.u8(),drawn:Array.from({length:t.u32()},()=>({code:t.u32(),position:t.u32()}))};case 91:return{type:e,player:t.u8(),amount:t.u32()};case 92:return{type:e,player:t.u8(),amount:t.u32()};case 93:return{type:e,card:k(t),target:k(t)};case 94:return{type:e,player:t.u8(),lp:t.u32()};case 96:return{type:e,card:k(t),target:k(t)};case 97:return{type:e,card:k(t),target:k(t)};case 100:return{type:e,player:t.u8(),amount:t.u32()};case 101:return{type:e,counter_type:t.u16(),controller:t.u8(),location:t.u8(),sequence:t.u8(),count:t.u16()};case 102:return{type:e,counter_type:t.u16(),controller:t.u8(),location:t.u8(),sequence:t.u8(),count:t.u16()};case 110:return{type:e,card:k(t),target:(()=>{let n=k(t);return Mt(n)?null:n})()};case 111:return{type:e,card:{...k(t),attack:t.u32(),defense:t.u32(),destroyed:t.u8()!=0},target:{...k(t),attack:t.u32(),defense:t.u32(),destroyed:t.u8()!=0}};case 112:return{type:e};case 113:return{type:e};case 114:return{type:e};case 120:return{type:e,...k(t),code:t.u32()};case 121:return{type:e};case 122:return{type:e};case 123:return{type:e};case 130:return{type:e,player:t.u8(),results:Array.from({length:t.u8()},()=>t.u8()!=0)};case 131:return{type:e,player:t.u8(),results:Array.from({length:t.u8()},()=>t.u8())};case 132:return{type:e,player:t.u8()};case 133:return{type:e,results:(()=>{let n=t.u8();return[n&3,n>>2&3]})()};case 140:return{type:e,player:t.u8(),count:t.u8(),available:t.u64()};case 141:return{type:e,player:t.u8(),count:t.u8(),available:t.u32()};case 142:return{type:e,player:t.u8(),opcodes:Array.from({length:t.u8()},()=>t.u64())};case 143:return{type:e,player:t.u8(),options:Array.from({length:t.u8()},()=>t.u64())};case 160:return{type:e,...k(t),card_hint:t.u8(),description:t.u64()};case 161:{let n=t.u8(),r=t.u32(),a=t.u32(),o=t.u32(),c=t.u32(),i=t.u32();return{type:e,player:n,deck_size:r,extra_faceup_count:o,deck_top_card:i==0?null:i,hand:Array.from({length:c},()=>({code:t.u32(),position:t.u32()})),extra:Array.from({length:a},()=>({code:t.u32(),position:t.u32()}))}}case 162:return{type:e,...ue(t)};case 163:return{type:e,name:(()=>{let n=t.bytes(t.u16());return t.u8(),new TextDecoder().decode(n)})()};case 164:return{type:e,hint:(()=>{let n=t.bytes(t.u16());return t.u8(),new TextDecoder().decode(n)})()};case 165:return{type:e,player:t.u8(),player_hint:t.u8(),description:t.u64()};case 170:return{type:e,card:t.u32()};case 180:return{type:e};case 190:return{type:e,cards:Array.from({length:t.u32()},()=>k(t))};default:return null}}var v=(t=>(t[t.SELECT_BATTLECMD=0]="SELECT_BATTLECMD",t[t.SELECT_IDLECMD=1]="SELECT_IDLECMD",t[t.SELECT_EFFECTYN=2]="SELECT_EFFECTYN",t[t.SELECT_YESNO=3]="SELECT_YESNO",t[t.SELECT_OPTION=4]="SELECT_OPTION",t[t.SELECT_CARD=5]="SELECT_CARD",t[t.SELECT_CARD_CODES=6]="SELECT_CARD_CODES",t[t.SELECT_UNSELECT_CARD=7]="SELECT_UNSELECT_CARD",t[t.SELECT_CHAIN=8]="SELECT_CHAIN",t[t.SELECT_DISFIELD=9]="SELECT_DISFIELD",t[t.SELECT_PLACE=10]="SELECT_PLACE",t[t.SELECT_POSITION=11]="SELECT_POSITION",t[t.SELECT_TRIBUTE=12]="SELECT_TRIBUTE",t[t.SELECT_COUNTER=13]="SELECT_COUNTER",t[t.SELECT_SUM=14]="SELECT_SUM",t[t.SORT_CARD=15]="SORT_CARD",t[t.ANNOUNCE_RACE=16]="ANNOUNCE_RACE",t[t.ANNOUNCE_ATTRIB=17]="ANNOUNCE_ATTRIB",t[t.ANNOUNCE_CARD=18]="ANNOUNCE_CARD",t[t.ANNOUNCE_NUMBER=19]="ANNOUNCE_NUMBER",t[t.ROCK_PAPER_SCISSORS=20]="ROCK_PAPER_SCISSORS",t))(v||{}),ht=(t=>(t[t.SELECT_CHAIN=0]="SELECT_CHAIN",t[t.SELECT_BATTLE=1]="SELECT_BATTLE",t[t.TO_M2=2]="TO_M2",t[t.TO_EP=3]="TO_EP",t))(ht||{}),ut=(t=>(t[t.SELECT_SUMMON=0]="SELECT_SUMMON",t[t.SELECT_SPECIAL_SUMMON=1]="SELECT_SPECIAL_SUMMON",t[t.SELECT_POS_CHANGE=2]="SELECT_POS_CHANGE",t[t.SELECT_MONSTER_SET=3]="SELECT_MONSTER_SET",t[t.SELECT_SPELL_SET=4]="SELECT_SPELL_SET",t[t.SELECT_ACTIVATE=5]="SELECT_ACTIVATE",t[t.TO_BP=6]="TO_BP",t[t.TO_EP=7]="TO_EP",t[t.SHUFFLE=8]="SHUFFLE",t))(ut||{});function ar(t){let e=new vt;switch(t.type){case 0:e.i32(t.action|(t.index??0)<<16);break;case 1:e.i32(t.action|(t.index??0)<<16);break;case 2:e.i32(t.yes?1:0);break;case 3:e.i32(t.yes?1:0);break;case 4:e.i32(t.index);break;case 5:case 12:case 14:if(t.indicies){e.i32(0),e.i32(t.indicies.length);for(let a of t.indicies)e.i32(a)}else e.i32(-1);break;case 6:if(t.codes){e.i32(0),e.i32(t.codes.length);for(let a of t.codes)e.i32(a)}else e.i32(-1);break;case 7:t.index===null?e.i32(-1):(e.i32(1),e.i32(t.index));break;case 9:case 10:for(let a of t.places)e.i8(a.player),e.i8(a.location),e.i8(a.sequence);break;case 8:t.index===null?e.i32(-1):e.i32(t.index);break;case 11:e.i32(t.position);break;case 13:for(let a of t.counters)e.i16(a);break;case 15:if(!t.order){e.i8(-1);break}e.i8(t.order.length);for(let a of t.order)e.i8(a);break;case 16:let n=0n;for(let a of t.races)n|=a;e.u64(n);break;case 17:let r=0;for(let a of t.attributes)r|=a;e.u32(r);break;case 18:e.i32(t.card);break;case 19:e.i32(t.value);break;case 20:e.i32(t.value);break}return e.buffer.subarray(0,e.off)}var rt=Symbol("duel-handle");function W(t){return new Map(t)}W([[0,"normal"],[1,"resolve"],[2,"reset"]]);W([[1,"turn"],[2,"card"],[3,"race"],[4,"attribute"],[5,"number"],[6,"desc_add"],[7,"desc_remove"]]);W([[6,"desc_add"],[7,"desc_remove"]]);W([[1,"retry"],[2,"hint"],[3,"waiting"],[4,"start"],[5,"win"],[6,"update_data"],[7,"update_card"],[8,"request_deck"],[10,"select_battlecmd"],[11,"select_idlecmd"],[12,"select_effectyn"],[13,"select_yesno"],[14,"select_option"],[15,"select_card"],[16,"select_chain"],[18,"select_place"],[19,"select_position"],[20,"select_tribute"],[21,"sort_chain"],[22,"select_counter"],[23,"select_sum"],[24,"select_disfield"],[25,"sort_card"],[26,"select_unselect_card"],[30,"confirm_decktop"],[31,"confirm_cards"],[32,"shuffle_deck"],[33,"shuffle_hand"],[34,"refresh_deck"],[35,"swap_grave_deck"],[36,"shuffle_set_card"],[37,"reverse_deck"],[38,"deck_top"],[39,"shuffle_extra"],[40,"new_turn"],[41,"new_phase"],[42,"confirm_extratop"],[50,"move"],[53,"pos_change"],[54,"set"],[55,"swap"],[56,"field_disabled"],[60,"summoning"],[61,"summoned"],[62,"spsummoning"],[63,"spsummoned"],[64,"flipsummoning"],[65,"flipsummoned"],[70,"chaining"],[71,"chained"],[72,"chain_solving"],[73,"chain_solved"],[74,"chain_end"],[75,"chain_negated"],[76,"chain_disabled"],[80,"card_selected"],[81,"random_selected"],[83,"become_target"],[90,"draw"],[91,"damage"],[92,"recover"],[93,"equip"],[94,"lpupdate"],[96,"card_target"],[97,"cancel_target"],[100,"pay_lpcost"],[101,"add_counter"],[102,"remove_counter"],[110,"attack"],[111,"battle"],[112,"attack_disabled"],[113,"damage_step_start"],[114,"damage_step_end"],[120,"missed_effect"],[121,"be_chain_target"],[122,"create_relation"],[123,"release_relation"],[130,"toss_coin"],[131,"toss_dice"],[132,"rock_paper_scissors"],[133,"hand_res"],[140,"announce_race"],[141,"announce_attrib"],[142,"announce_card"],[143,"announce_number"],[160,"card_hint"],[161,"tag_swap"],[162,"reload_field"],[163,"ai_name"],[164,"show_hint"],[165,"player_hint"],[170,"match_kill"],[180,"custom_msg"],[190,"remove_cards"]]);W([[0,"select_battlecmd"],[1,"select_idlecmd"],[2,"select_effectyn"],[3,"select_yesno"],[4,"select_option"],[5,"select_card"],[6,"select_card_codes"],[7,"select_unselect_card"],[8,"select_chain"],[9,"select_disfield"],[10,"select_place"],[11,"select_position"],[12,"select_tribute"],[13,"select_counter"],[14,"select_sum"],[15,"sort_card"],[16,"announce_race"],[17,"announce_attrib"],[18,"announce_card"],[19,"announce_number"],[20,"rock_paper_scissors"]]);W([[0,"select_chain"],[1,"select_battle"],[2,"to_m2"],[3,"to_ep"]]);W([[0,"select_summon"],[1,"select_special_summon"],[2,"select_pos_change"],[3,"select_monster_set"],[4,"select_spell_set"],[5,"select_activate"],[6,"to_bp"],[7,"to_ep"],[8,"shuffle"]]);W([[F.CODE,"code"],[F.POSITION,"position"],[F.ALIAS,"alias"],[F.TYPE,"type"],[F.LEVEL,"level"],[F.RANK,"rank"],[F.ATTRIBUTE,"attribute"],[F.RACE,"race"],[F.ATTACK,"attack"],[F.DEFENSE,"defense"],[F.BASE_ATTACK,"base_attack"],[F.BASE_DEFENSE,"base_defense"],[F.REASON,"reason"],[F.REASON_CARD,"reason_card"],[F.EQUIP_CARD,"equip_card"],[F.TARGET_CARD,"target_card"],[F.OVERLAY_CARD,"overlay_card"],[F.COUNTERS,"counters"],[F.OWNER,"owner"],[F.STATUS,"status"],[F.IS_PUBLIC,"is_public"],[F.LSCALE,"lscale"],[F.RSCALE,"rscale"],[F.LINK,"link"],[F.IS_HIDDEN,"is_hidden"],[F.COVER,"cover"]]);W([[ot.OCG,"ocg"],[ot.TCG,"tcg"],[ot.ANIME,"anime"],[ot.ILLEGAL,"illegal"],[ot.VIDEO_GAME,"video_game"],[ot.CUSTOM,"custom"],[ot.SPEED,"speed"],[ot.PRERELEASE,"prerelease"],[ot.RUSH,"rush"],[ot.LEGEND,"legend"],[ot.HIDDEN,"hidden"]]);W([[mt.END,"end"],[mt.WAITING,"waiting"],[mt.CONTINUE,"continue"]]);W([[Q.FACEUP_ATTACK,"faceup_attack"],[Q.FACEDOWN_ATTACK,"facedown_attack"],[Q.FACEUP_DEFENSE,"faceup_defense"],[Q.FACEDOWN_DEFENSE,"facedown_defense"],[Q.FACEUP,"faceup"],[Q.FACEDOWN,"facedown"],[Q.ATTACK,"attack"],[Q.DEFENSE,"defense"]]);W([[z.DECK,"deck"],[z.HAND,"hand"],[z.MZONE,"mzone"],[z.SZONE,"szone"],[z.GRAVE,"grave"],[z.REMOVED,"removed"],[z.EXTRA,"extra"],[z.OVERLAY,"overlay"],[z.FZONE,"fzone"],[z.PZONE,"pzone"],[z.ONFIELD,"onfield"],[z.ALL,"all"]]);W([[Z.MONSTER,"monster"],[Z.SPELL,"spell"],[Z.TRAP,"trap"],[Z.NORMAL,"normal"],[Z.EFFECT,"effect"],[Z.FUSION,"fusion"],[Z.RITUAL,"ritual"],[Z.TRAPMONSTER,"trapmonster"],[Z.SPIRIT,"spirit"],[Z.UNION,"union"],[Z.GEMINI,"gemini"],[Z.TUNER,"tuner"],[Z.SYNCHRO,"synchro"],[Z.TOKEN,"token"],[Z.MAXIMUM,"maximum"],[Z.QUICKPLAY,"quickplay"],[Z.CONTINUOUS,"continuous"],[Z.EQUIP,"equip"],[Z.FIELD,"field"],[Z.COUNTER,"counter"],[Z.FLIP,"flip"],[Z.TOON,"toon"],[Z.XYZ,"xyz"],[Z.PENDULUM,"pendulum"],[Z.SPSUMMON,"spsummon"],[Z.LINK,"link"]]);W([[At.EARTH,"earth"],[At.WATER,"water"],[At.FIRE,"fire"],[At.WIND,"wind"],[At.LIGHT,"light"],[At.DARK,"dark"],[At.DIVINE,"divine"]]);W([[V.WARRIOR,"warrior"],[V.SPELLCASTER,"spellcaster"],[V.FAIRY,"fairy"],[V.FIEND,"fiend"],[V.ZOMBIE,"zombie"],[V.MACHINE,"machine"],[V.AQUA,"aqua"],[V.PYRO,"pyro"],[V.ROCK,"rock"],[V.WINGEDBEAST,"winged_beast"],[V.PLANT,"plant"],[V.INSECT,"insect"],[V.THUNDER,"thunder"],[V.DRAGON,"dragon"],[V.BEAST,"beast"],[V.BEASTWARRIOR,"beast_warrior"],[V.DINOSAUR,"dinosaur"],[V.FISH,"fish"],[V.SEASERPENT,"sea_serpent"],[V.REPTILE,"reptile"],[V.PSYCHIC,"psychic"],[V.DIVINE,"divine"],[V.CREATORGOD,"creator_god"],[V.WYRM,"wyrm"],[V.CYBERSE,"cyberse"],[V.ILLUSION,"illusion"],[V.CYBORG,"cyborg"],[V.MAGICALKNIGHT,"magical_knight"],[V.HIGHDRAGON,"high_dragon"],[V.OMEGAPSYCHIC,"omega_psychic"],[V.CELESTIALWARRIOR,"celestial_warrior"],[V.GALAXY,"galaxy"]]);W([[Ct.BOTTOM_LEFT,"bottom_left"],[Ct.BOTTOM,"bottom"],[Ct.BOTTOM_RIGHT,"bottom_right"],[Ct.LEFT,"left"],[Ct.RIGHT,"right"],[Ct.TOP_LEFT,"top_left"],[Ct.TOP,"top"],[Ct.TOP_RIGHT,"top_right"]]);W([[bt.SCISSORS,"scissors"],[bt.ROCK,"rock"],[bt.PAPER,"paper"]]);W([[y.TEST_MODE,"test_mode"],[y.ATTACK_FIRST_TURN,"attack_first_turn"],[y.USE_TRAPS_IN_NEW_CHAIN,"use_traps_in_new_chain"],[y.SIX_STEP_BATLLE_STEP,"six_step_batlle_step"],[y.PSEUDO_SHUFFLE,"pseudo_shuffle"],[y.TRIGGER_WHEN_PRIVATE_KNOWLEDGE,"trigger_when_private_knowledge"],[y.SIMPLE_AI,"simple_ai"],[y.RELAY,"relay"],[y.OBSOLETE_IGNITION,"obsolete_ignition"],[y.FIRST_TURN_DRAW,"first_turn_draw"],[y.ONE_FACEUP_FIELD,"one_faceup_field"],[y.PZONE,"pzone"],[y.SEPARATE_PZONE,"separate_pzone"],[y.EMZONE,"emzone"],[y.FSX_MMZONE,"fsx_mmzone"],[y.TRAP_MONSTERS_NOT_USE_ZONE,"trap_monsters_not_use_zone"],[y.RETURN_TO_DECK_TRIGGERS,"return_to_extra_deck_triggers"],[y.TRIGGER_ONLY_IN_LOCATION,"trigger_only_in_location"],[y.SPSUMMON_ONCE_OLD_NEGATE,"spsummon_once_old_negate"],[y.CANNOT_SUMMON_OATH_OLD,"cannot_summon_oath_old"],[y.NO_STANDBY_PHASE,"no_standby_phase"],[y.NO_MAIN_PHASE_2,"no_main_phase_2"],[y.THREE_COLUMNS_FIELD,"three_columns_field"],[y.DRAW_UNTIL_5,"draw_until_5"],[y.NO_HAND_LIMIT,"no_hand_limit"],[y.UNLIMITED_SUMMONS,"unlimited_summons"],[y.INVERTED_QUICK_PRIORITY,"inverted_quick_priority"],[y.EQUIP_NOT_SENT_IF_MISSING_TARGET,"equip_not_sent_if_missing_target"],[y.ZERO_ATK_DESTROYED,"zero_atk_destroyed"],[y.STORE_ATTACK_REPLAYS,"store_attack_replays"],[y.SINGLE_CHAIN_IN_DAMAGE_SUBSTEP,"single_chain_in_damage_substep"],[y.CAN_REPOS_IF_NON_SUMPLAYER,"can_repos_if_non_sumplayer"],[y.TCG_SEGOC_NONPUBLIC,"tcg_segoc_nonpublic"],[y.TCG_SEGOC_FIRSTTRIGGER,"tcg_segoc_firsttrigger"],[y.MODE_SPEED,"mode_speed"],[y.MODE_RUSH,"mode_rush"],[y.MODE_GOAT,"mode_goat"],[y.MODE_MR2,"mode_mr2"],[y.MODE_MR3,"mode_mr3"],[y.MODE_MR4,"mode_mr4"],[y.MODE_MR5,"mode_mr5"]]);W([[Gt.ERROR,"error"],[Gt.FROM_SCRIPT,"from_script"],[Gt.FOR_DEBUG,"for_debug"],[Gt.UNDEFINED,"undefined"]]);W([[Et.DRAW,"draw"],[Et.STANDBY,"standby"],[Et.MAIN1,"main1"],[Et.BATTLE_START,"battle_start"],[Et.BATTLE_STEP,"battle_step"],[Et.DAMAGE,"damage"],[Et.DAMAGE_CAL,"damage_cal"],[Et.BATTLE,"battle"],[Et.MAIN2,"main2"],[Et.END,"end"]]);W([[lt.EVENT,"event"],[lt.MESSAGE,"message"],[lt.SELECTMSG,"selectmsg"],[lt.OPSELECTED,"opselected"],[lt.EFFECT,"effect"],[lt.RACE,"race"],[lt.ATTRIB,"attrib"],[lt.CODE,"code"],[lt.NUMBER,"number"],[lt.CARD,"card"],[lt.ZONE,"zone"]]);W([[q.DRAW_PHASE,"draw_phase"],[q.STANDBY_PHASE,"standby_phase"],[q.MAIN_END,"main_end"],[q.BATTLE_START,"battle_start"],[q.BATTLE_END,"battle_end"],[q.END_PHASE,"end_phase"],[q.SUMMON,"summon"],[q.SPSUMMON,"spsummon"],[q.FLIPSUMMON,"flipsummon"],[q.MSET,"mset"],[q.SSET,"sset"],[q.POS_CHANGE,"pos_change"],[q.ATTACK,"attack"],[q.DAMAGE_STEP,"damage_step"],[q.DAMAGE_CAL,"damage_cal"],[q.CHAIN_END,"chain_end"],[q.DRAW,"draw"],[q.DAMAGE,"damage"],[q.RECOVER,"recover"],[q.DESTROY,"destroy"],[q.REMOVE,"remove"],[q.TOHAND,"tohand"],[q.TODECK,"todeck"],[q.TOGRAVE,"tograve"],[q.BATTLE_PHASE,"battle_phase"],[q.EQUIP,"equip"],[q.BATTLE_STEP_END,"battle_step_end"],[q.BATTLED,"battled"]]);var w={ADD:0x4000000000000000n,SUB:0x4000000100000000n,MUL:0x4000000200000000n,DIV:0x4000000300000000n,AND:0x4000000400000000n,OR:0x4000000500000000n,NEG:0x4000000600000000n,NOT:0x4000000700000000n,BAND:0x4000000800000000n,BOR:0x4000000900000000n,BNOT:0x4000001000000000n,BXOR:0x4000001100000000n,LSHIFT:0x4000001200000000n,RSHIFT:0x4000001300000000n,ALLOW_ALIASES:0x4000001400000000n,ALLOW_TOKENS:0x4000001500000000n,ISCODE:0x4000010000000000n,ISSETCARD:0x4000010100000000n,ISTYPE:0x4000010200000000n,ISRACE:0x4000010300000000n,ISATTRIBUTE:0x4000010400000000n,GETCODE:0x4000010500000000n,GETSETCARD:0x4000010600000000n,GETTYPE:0x4000010700000000n,GETRACE:0x4000010800000000n,GETATTRIBUTE:0x4000010900000000n};W([[w.ADD,"add"],[w.SUB,"sub"],[w.MUL,"mul"],[w.DIV,"div"],[w.AND,"and"],[w.OR,"or"],[w.NEG,"neg"],[w.NOT,"not"],[w.BAND,"band"],[w.BOR,"bor"],[w.BNOT,"bnot"],[w.BXOR,"bxor"],[w.LSHIFT,"lshift"],[w.RSHIFT,"rshift"],[w.ALLOW_ALIASES,"allow_aliases"],[w.ALLOW_TOKENS,"allow_tokens"],[w.ISCODE,"iscode"],[w.ISSETCARD,"issetcard"],[w.ISTYPE,"istype"],[w.ISRACE,"israce"],[w.ISATTRIBUTE,"isattribute"],[w.GETCODE,"getcode"],[w.GETSETCARD,"getsetcard"],[w.GETTYPE,"gettype"],[w.GETRACE,"getrace"],[w.GETATTRIBUTE,"getattribute"]]);var fe=Symbol.for("OcgCoreInternal");async function cr(t){return(t==null?void 0:t.sync)??!1?await ir(t??{}):await or(t??{})}function _e(t,e){let n=new Uint16Array([...e,0]),r=t._malloc(n.byteLength);return lr(Pt(t.HEAP8),n,r),r}async function ir({...t}){let e=!t.wasmBinary&&!t.locateFile,[n,r]=await Promise.all([ur(),e?fr():t.wasmBinary]);r&&(t.wasmBinary=r);let a=0,o=new Map,c,i=(f,E)=>Pt(c.HEAP8,f,E);return c=await n({...de(o),...t,handleDataReader(f,E,C){let{cardReader:d}=o.get(f),S=d(E),H=S!=null&&S.setcodes.length?_e(c,S.setcodes):0;oe(i(C),{ptrSize:4,...S,setcodes:H})},handleScriptReader(f,E,C){let{scriptReader:d}=o.get(f);return d(C)}}),{...Te(c),[fe]:{module:c,callbacks:o},createDuel(f){let E=++a;o.set(E,{cardReader:f.cardReader,errorHandler:f.errorHandler,scriptReader:f.scriptReader});let C=c.stackSave(),d=c.stackAlloc(4),S=c.stackAlloc(104);if(le(i(S),{...f,ptrSize:4,cardReader:0,cardReaderPayload:E,cardReaderDone:0,cardReaderDonePayload:0,errorHandler:0,errorHandlerPayload:E,scriptReader:0,scriptReaderPayload:E,enableUnsafeLibraries:!0}),c._ocgapiCreateDuel(d,S)!=0)return null;let H=c.getValue(d,"i32");return c.stackRestore(C),{[rt]:{handle:H,callback:E}}},duelNewCard({[rt]:{handle:f}},E){let C=c.stackSave(),d=c.stackAlloc(24);se(i(d),E),c._ocgapiDuelNewCard(f,d),c.stackRestore(C)},startDuel({[rt]:{handle:f}}){c._ocgapiStartDuel(f)},duelProcess({[rt]:{handle:f}}){return c._ocgapiDuelProcess(f)},loadScript({[rt]:{handle:f}},E,C){let d=c.stackSave(),S=c.lengthBytesUTF8(C),H=c._malloc(S+1);c.stringToUTF8(C,H,S+1);let L=c.lengthBytesUTF8(E),M=c.stackAlloc(L+1);c.stringToUTF8(E,M,L+1);try{return c._ocgapiLoadScript(f,H,S,M)==1}finally{c._free(H),c.stackRestore(d)}}}}async function or({...t}){if(!("Suspending"in WebAssembly))throw new Error("jspi not supported");let e=!t.wasmBinary&&!t.locateFile,[n,r]=await Promise.all([sr(),e?Er():t.wasmBinary]);r&&(t.wasmBinary=r);let a=0,o=new Map,c,i=(f,E)=>Pt(c.HEAP8,f,E);return c=await n({...de(o),...t,async handleDataReader(f,E,C){let{cardReader:d}=o.get(f),S=await d(E),H=S!=null&&S.setcodes.length?_e(c,S.setcodes):0;oe(i(C),{...S,ptrSize:4,setcodes:H})},async handleScriptReader(f,E,C){let{scriptReader:d}=o.get(f);return await d(C)}}),{...Te(c),[fe]:{module:c,callbacks:o},async createDuel(f){let E=++a;o.set(E,{cardReader:f.cardReader,errorHandler:f.errorHandler,scriptReader:f.scriptReader});let C=c.stackSave(),d=c.stackAlloc(4),S=c.stackAlloc(104);le(i(S),{...f,ptrSize:4,cardReader:0,cardReaderPayload:E,cardReaderDone:0,cardReaderDonePayload:0,errorHandler:0,errorHandlerPayload:E,scriptReader:0,scriptReaderPayload:E,enableUnsafeLibraries:!0});try{if(await c._ocgapiCreateDuel(d,S)!=0)return null;let H=c.getValue(d,"i32");return{[rt]:{handle:H,callback:E}}}finally{c.stackRestore(C)}},async duelNewCard({[rt]:{handle:f}},E){let C=c.stackSave(),d=c.stackAlloc(24);se(i(d),E);try{await c._ocgapiDuelNewCard(f,d)}finally{c.stackRestore(C)}},async startDuel({[rt]:{handle:f}}){await c._ocgapiStartDuel(f)},async duelProcess({[rt]:{handle:f}}){return await c._ocgapiDuelProcess(f)},async loadScript({[rt]:{handle:f}},E,C){let d=c.stackSave(),S=c.lengthBytesUTF8(C),H=c._malloc(S+1);c.stringToUTF8(C,H,S+1);let L=c.lengthBytesUTF8(E),M=c.stackAlloc(L+1);c.stringToUTF8(E,M,L+1);try{return await c._ocgapiLoadScript(f,H,S,M)==1}finally{c._free(H),c.stackRestore(d)}}}}function de(t){return{print(e){console.log(e)},printErr(e){console.error(e)},handleLogHandler(e,n,r){let{errorHandler:a}=t.get(e);a==null||a(r,n)}}}function Te(t){let e=(n,r)=>Pt(t.HEAP8,n,r);return{getVersion(){let n=t.stackSave(),r=t.stackAlloc(4),a=t.stackAlloc(4);t.getValue(r,"i32");try{return t._ocgapiGetVersion(r,a),[t.getValue(r,"i32"),t.getValue(a,"i32")]}finally{t.stackRestore(n)}},destroyDuel({[rt]:{handle:n}}){t._ocgapiDestroyDuel(n)},duelGetMessage({[rt]:{handle:n}}){let r=t.stackSave(),a=t.stackAlloc(4),o=t._ocgapiDuelGetMessage(n,a),c=t.getValue(a,"i32");t.stackRestore(r);let i=new Lt(new DataView(t.HEAP8.buffer,o,c)),f=[];for(;i.avail>0;){let E=i.i32(),C=i.sub(E),d=rr(C);if(!d){C.reset(),console.warn(`failed to parse a message: ${C.u8()}`);continue}C.avail!==0&&console.warn(`message ${d.type} not fully read: ${C.bytes(C.avail)}`),f.push(d)}return f},duelSetResponse({[rt]:{handle:n}},r){let a=ar(r),o=t.stackSave(),c=t.stackAlloc(a.length);t.HEAPU8.set(a,c);try{t._ocgapiDuelSetResponse(n,c,a.length)}finally{t.stackRestore(o)}},duelQueryCount({[rt]:{handle:n}},r,a){return t._ocgapiDuelQueryCount(n,r,a)},duelQuery({[rt]:{handle:n}},r){let a=new vt(24,!0);a.u32(r.flags),a.u8(r.controller),a.u32(r.location),a.u32(r.sequence),a.u32(r.overlaySequence??0);let o=t.stackSave();try{let c=a.get(4),i=t.stackAlloc(c.byteLength);t.HEAP8.set(c,i);let f=t.stackAlloc(4),E=t._ocgapiDuelQuery(n,f,i),C=t.getValue(f,"i32"),d=new Lt(e(E,C));return Ee(d)}finally{t.stackRestore(o)}},duelQueryLocation({[rt]:{handle:n}},r){let a=new vt(24,!0);a.u32(r.flags),a.u8(r.controller),a.u32(r.location),a.u32(0),a.u32(0);let o=t.stackSave();try{let c=a.get(4),i=t.stackAlloc(c.byteLength);t.HEAP8.set(c,i);let f=t.stackAlloc(4),E=t._ocgapiDuelQueryLocation(n,f,i),C=t.getValue(f,"i32"),d=new Lt(e(E,C));return Jn(d)}finally{t.stackRestore(o)}},duelQueryField({[rt]:{handle:n}}){let r=t.stackSave();try{let a=t.stackAlloc(4),o=t._ocgapiDuelQueryField(n,a),c=t.getValue(a,"i32"),i=new Lt(e(o,c));return ue(i)}finally{t.stackRestore(r)}}}}function Pt(t,e=0,n=-1){return new DataView(t.buffer,t.byteOffset+e,n<0?t.length-e:n)}function lr(t,e,n){e instanceof Uint16Array?e.forEach((r,a)=>t.setUint16(n+a*2,r,!0)):e instanceof Uint32Array?e.forEach((r,a)=>t.setUint32(n+a*4,r,!0)):e instanceof BigUint64Array?e.forEach((r,a)=>t.setBigUint64(n+a*4,r,!0)):e instanceof Int16Array?e.forEach((r,a)=>t.setInt16(n+a*2,r,!0)):e instanceof Int32Array?e.forEach((r,a)=>t.setInt32(n+a*4,r,!0)):e instanceof BigInt64Array&&e.forEach((r,a)=>t.setBigInt64(n+a*4,r,!0))}async function sr(){return(await import("./ocgcore.jspi-V6S5ZB3O-CK6EysJc.js")).default}async function Er(){return(await import("./ocgcore.jspi-GUWNQ5YU-C_1N2V67.js")).default.buffer}async function ur(){return(await import("./ocgcore.sync-VACWSK37-Bz498rOt.js")).default}async function fr(){return(await import("./ocgcore.sync-QT457TNR-DPLNm_2W.js")).default.buffer}const _r={monster:1,spell:2,trap:4,normal:16,effect:32,fusion:64,ritual:128,tuner:4096,synchro:8192,"quick-play":65536,continuous:131072,equip:262144,field:524288,counter:1048576,xyz:8388608,pendulum:16777216,link:67108864},Qt={1:64,2:128,3:256,4:8,6:32,7:1,8:2,9:4};function dr(t){let e=0;for(const r of t.types){const a=_r[r];r==="normal"&&!t.types.includes("monster")||a&&(e|=a)}const n=t.types.includes("link");return{code:t.id,alias:0,setcodes:t.setcodes,type:e,level:t.level??t.rank??t.link??0,attribute:0,race:0n,attack:t.atk??0,defense:n?(t.linkMarkers??[]).reduce((r,a)=>r|(Qt[a]??0),0):t.def??0,lscale:t.pendulumScale??0,rscale:t.pendulumScale??0,link_marker:(t.linkMarkers??[]).reduce((r,a)=>r|(Qt[a]??0),0)}}const Tr={500:"릴리스할 카드를 선택하세요",501:"버릴 카드를 선택하세요",502:"파괴할 카드를 선택하세요",503:"제외할 카드를 선택하세요",504:"묘지로 보낼 카드를 선택하세요",505:"패로 되돌릴 카드를 선택하세요",506:"패에 넣을 카드를 선택하세요",507:"덱으로 되돌릴 카드를 선택하세요",508:"일반 소환할 카드를 선택하세요",509:"특수 소환할 카드를 선택하세요",510:"세트할 카드를 선택하세요",511:"융합 소재를 선택하세요",512:"싱크로 소재를 선택하세요",513:"엑시즈 소재를 선택하세요",514:"앞면 표시 카드를 선택하세요",515:"뒷면 표시 카드를 선택하세요",516:"공격 표시 몬스터를 선택하세요",517:"수비 표시 몬스터를 선택하세요",518:"장착할 카드를 선택하세요",519:"제거할 엑시즈 소재를 선택하세요",520:"컨트롤을 얻을 몬스터를 선택하세요",521:"대신 파괴할 카드를 선택하세요",522:"앞면 공격 표시 몬스터를 선택하세요",523:"앞면 수비 표시 몬스터를 선택하세요",524:"뒷면 공격 표시 몬스터를 선택하세요",525:"뒷면 수비 표시 몬스터를 선택하세요",526:"확인할 카드를 선택하세요",527:"필드에 놓을 카드를 선택하세요",528:"표시 형식을 변경할 몬스터를 선택하세요",529:"자신의 카드를 선택하세요",530:"상대의 카드를 선택하세요",531:"릴리스할 몬스터를 선택하세요",532:"엑시즈 소재를 제거할 몬스터를 선택하세요",533:"링크 소재를 선택하세요",549:"공격 대상을 선택하세요",550:"발동할 효과를 선택하세요",551:"효과의 대상을 선택하세요",555:"선택지를 고르세요",556:"처리할 효과를 선택하세요",560:"카드를 선택하세요",561:"표시 형식을 선택하세요",565:"숫자를 선택하세요",566:"발동할 효과를 선택하세요",567:"레벨/랭크를 선택하세요",568:"처리할 카드를 선택하세요",569:"존을 선택하세요",570:"사용 불가로 할 존을 선택하세요",571:"놓을 존을 선택하세요",575:"효과를 무효로 할 카드를 선택하세요",576:"공격력/수비력을 바꿀 몬스터를 선택하세요",577:"적용할 몬스터를 선택하세요",578:"소재로 할 카드를 선택하세요",579:"묘지로 되돌릴 카드를 선택하세요"},Cr={1068:"장착",1160:"펜듈럼 존에 발동",1163:"펜듈럼 소환",1170:"융합 소환",1171:"의식 소환",1172:"싱크로 소환",1173:"엑시즈 소환",1174:"링크 소환",30:"이 효과를 발동하시겠습니까?",31:"효과를 적용하시겠습니까?",93:"선택을 끝내시겠습니까?",94:"이 카드의 효과를 발동하시겠습니까?",95:"처리를 계속하시겠습니까?",96:"카드를 계속 선택하시겠습니까?",221:"이 카드의 효과를 발동하시겠습니까?",1150:"효과 발동",1151:"펜듈럼 효과 발동",1152:"특수 소환"},pr={1:"드로우 페이즈",2:"스탠바이 페이즈",4:"메인 페이즈 1",8:"배틀 페이즈",16:"배틀 페이즈",32:"배틀 페이즈",64:"배틀 페이즈",128:"배틀 페이즈",256:"메인 페이즈 2",512:"엔드 페이즈"},jt={1:"덱",2:"패",4:"몬스터 존",8:"마법/함정 존",16:"묘지",32:"제외",64:"엑스트라 덱",128:"엑시즈 소재",256:"필드 존",512:"펜듈럼 존"};async function Sr(t){return cr({sync:!0,...t})}function Ar(){const t=new BigUint64Array(4);crypto.getRandomValues(t);for(let e=0;e<4;e++)t[e]===0n&&(t[e]=1n);return[t[0],t[1],t[2],t[3]]}function gr(t,e){let n=Number(e&0xffffffffn)||1;const r=()=>{n|=0,n=n+1831565813|0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},a=t.slice();for(let o=a.length-1;o>0;o--){const c=Math.floor(r()*(o+1));[a[o],a[c]]=[a[c],a[o]]}return a}const Or=16338743,Nr=3,Ir=4,hr=5,mr=10;function Rr(t){return{cardReader:e=>{var n;return((n=t.cards)==null?void 0:n.get(e))??null},scriptReader:e=>{var n;return((n=t.s)==null?void 0:n.readScript(e))??null},errorHandler:(e,n)=>{var r,a;(r=t.s)==null||r.errors.push(n),(a=t.s)==null||a.onScriptError(n)}}}class Fr{constructor(e){K(this,"firstSeat");K(this,"core");K(this,"handle",null);K(this,"names");K(this,"labels");K(this,"cardsById");K(this,"readScript");K(this,"opts");K(this,"logs",[[],[]]);K(this,"events",[[],[]]);K(this,"pending",null);K(this,"promptSeq",0);K(this,"hintFor",[null,null]);K(this,"pendSummon",!1);K(this,"pendCodes",[]);K(this,"lastChooser",null);K(this,"lastHint",null);K(this,"lp");K(this,"turn",0);K(this,"turnTeam",0);K(this,"phase",0);K(this,"result",null);K(this,"seed");K(this,"chainMode",["when-possible","when-possible"]);K(this,"responses",[]);K(this,"replayPos",0);K(this,"errors",[]);K(this,"cbRef",null);this.opts=e,this.core=e.core,this.firstSeat=e.firstSeat,this.readScript=e.readScript,this.names=new Map(e.cards.map(r=>[r.id,r.name])),this.labels=new Map(e.cards.map(r=>[r.id,r.effectLabels??[]])),this.cardsById=new Map(e.cards.map(r=>[r.id,r])),this.seed=e.seed??Ar();const n=e.startingLP??8e3;this.lp=[n,n]}teamOf(e){return e===this.firstSeat?0:1}seatOf(e){return e===0?this.firstSeat:1-this.firstSeat}start(){const e=new Map(this.opts.cards.map(c=>[c.id,dr(c)])),n={s:this,cards:e};this.cbRef=n;const r=this.opts.setup,a=c=>({startingLP:(r==null?void 0:r[c].lp)??this.lp[c],startingDrawCount:r?0:5,drawCountPerTurn:1});if(r)for(const c of[0,1])r[c].lp&&(this.lp[c]=r[c].lp);const o=this.core.createDuel({flags:y.MODE_MR5,seed:this.seed,team1:a(this.seatOf(0)),team2:a(this.seatOf(1)),...Rr(n)});if(!o)throw new Error("듀얼을 만들지 못했습니다");this.handle=o;for(const c of["constant.lua","utility.lua"]){const i=this.readScript(c);if(!i||!this.core.loadScript(o,c,i))throw new Error(`${c}을(를) 불러오지 못했습니다`)}r&&this.placeSetup(o,r);for(const c of[0,1]){if(r)break;const i=this.opts.decks[c],f=this.teamOf(c),E=gr(i.main,this.seed[c+1]^this.seed[0]);for(const C of E)this.core.duelNewCard(o,{team:f,duelist:0,code:C,controller:f,location:z.DECK,sequence:0,position:Q.FACEDOWN_DEFENSE});for(const C of i.extra)this.core.duelNewCard(o,{team:f,duelist:0,code:C,controller:f,location:z.EXTRA,sequence:0,position:Q.FACEDOWN_DEFENSE})}this.core.startDuel(o),this.pushLog(null,{text:`듀얼 시작. 선공은 ${this.seatLabel(this.firstSeat)}입니다.`,kind:"info"}),this.advance()}placeSetup(e,n){for(const r of[0,1]){const a=this.teamOf(r),o=n[r],c=(i,f,E,C)=>this.core.duelNewCard(e,{team:a,duelist:0,code:i,controller:a,location:f,sequence:E,position:C});for(const i of[...o.deck??[]].reverse())c(i,z.DECK,0,Q.FACEDOWN_DEFENSE);for(const i of o.hand??[])c(i,z.HAND,0,Q.FACEDOWN_DEFENSE);for(const i of o.extra??[])c(i,z.EXTRA,0,Q.FACEDOWN_DEFENSE);for(const i of o.extraUp??[])c(i,z.EXTRA,0,Q.FACEUP_ATTACK);for(const i of o.grave??[])c(i,z.GRAVE,0,Q.FACEUP_ATTACK);for(const i of o.banished??[])c(i,z.REMOVED,0,Q.FACEUP_ATTACK);for(const i of o.mzone??[])c(i.code,z.MZONE,i.seq,i.pos??Q.FACEUP_ATTACK);for(const i of o.szone??[])c(i.code,z.SZONE,i.seq,i.pos??Q.FACEDOWN_ATTACK);for(const i of o.pzone??[])c(i.code,z.SZONE,i.seq===0?0:4,Q.FACEUP_ATTACK)}}addHandCard(e,n){if(!this.handle)return;const r=this.teamOf(e);this.core.duelNewCard(this.handle,{team:r,duelist:0,code:n,controller:r,location:z.HAND,sequence:0,position:Q.FACEDOWN_DEFENSE})}onScriptError(e){var n,r;(r=(n=this.opts).onScriptError)==null||r.call(n,e)}destroy(){this.handle&&this.core.destroyDuel(this.handle),this.handle=null,this.cbRef&&(this.cbRef.s=null,this.cbRef.cards=null)}get ended(){return this.result!==null}get currentPrompt(){var e;return((e=this.pending)==null?void 0:e.prompt)??null}get duelResult(){return this.result}peekEvents(e){return this.events[e]}get turnNumber(){return this.turn}get turnSeat(){return this.seatOf(this.turnTeam)}seatLabel(e){var n;return((n=this.opts.names)==null?void 0:n[e])||(e===0?"플레이어 1":"플레이어 2")}advance(){var n;const e=this.handle;if(!(!e||this.result)){for(let r=0;r<1e4;r++){const a=this.core.duelProcess(e),o=this.core.duelGetMessage(e);let c=null;for(const E of o){if(E.type===m.RETRY){if(this.pending){this.pending.prompt={...this.pending.prompt,retry:!0,id:++this.promptSeq};return}continue}if(this.isSelect(E)?c=E:this.handleMessage(E),this.result)return}if(a===mt.END){this.result||this.finish(null,"draw","듀얼이 끝났습니다.");return}if(a===mt.CONTINUE)continue;if(!c){this.errors.push("응답 대기 중인데 선택 메시지가 없습니다");return}const i=this.opts.replay;if(i){if(((n=i[this.replayPos])==null?void 0:n.answer)==="auto"){this.replayPos++,this.responses.push({seat:this.seatOf(c.player),answer:"auto"}),this.core.duelSetResponse(e,this.defaultAuto(c));continue}this.pending=this.buildPending(c);return}const f=this.autoResponse(c);if(f){this.responses.push({seat:this.seatOf(c.player),answer:"auto"}),this.core.duelSetResponse(e,f);continue}this.pending=this.buildPending(c);return}this.errors.push("진행 횟수 초과")}}isSelect(e){switch(e.type){case m.SELECT_BATTLECMD:case m.SELECT_IDLECMD:case m.SELECT_EFFECTYN:case m.SELECT_YESNO:case m.SELECT_OPTION:case m.SELECT_CARD:case m.SELECT_CHAIN:case m.SELECT_PLACE:case m.SELECT_POSITION:case m.SELECT_TRIBUTE:case m.SORT_CHAIN:case m.SELECT_COUNTER:case m.SELECT_SUM:case m.SELECT_DISFIELD:case m.SORT_CARD:case m.SELECT_UNSELECT_CARD:case m.ANNOUNCE_RACE:case m.ANNOUNCE_ATTRIB:case m.ANNOUNCE_CARD:case m.ANNOUNCE_NUMBER:case m.ROCK_PAPER_SCISSORS:return!0;default:return!1}}defaultAuto(e){switch(e.type){case m.SORT_CHAIN:case m.SORT_CARD:return{type:v.SORT_CARD,order:null};case m.ROCK_PAPER_SCISSORS:return{type:v.ROCK_PAPER_SCISSORS,value:1};default:return{type:v.SELECT_CHAIN,index:null}}}replayStep(){const e=this.opts.replay;if(!e||this.result||!this.pending)return!1;const n=e[this.replayPos];if(!n||n.answer==="auto")return!1;this.replayPos++;const r=this.respond(n.seat,n.answer);return r?(this.errors.push(`리플레이 응답이 맞지 않습니다: ${r}`),!1):!0}get replayProgress(){var e;return{at:this.replayPos,total:((e=this.opts.replay)==null?void 0:e.length)??0}}autoResponse(e){switch(e.type){case m.SORT_CHAIN:case m.SORT_CARD:return{type:v.SORT_CARD,order:null};case m.SELECT_CHAIN:{if(e.forced)return null;const n=this.seatOf(e.player),r=this.chainMode[n];return e.selects.length===0&&r!=="always"?{type:v.SELECT_CHAIN,index:null}:r==="auto"&&e.spe_count===0&&this.chainLength()===0?{type:v.SELECT_CHAIN,index:null}:null}case m.ROCK_PAPER_SCISSORS:return{type:v.ROCK_PAPER_SCISSORS,value:1};default:return null}}chainLength(){return this.handle?this.core.duelQueryField(this.handle).chain.length:0}setChainMode(e,n){this.chainMode[e]=n}respond(e,n,r){if(this.result)return"듀얼이 이미 끝났습니다";const a=this.pending;if(!a)return"지금은 고를 것이 없습니다";if(a.prompt.player!==e)return"상대가 고르는 중입니다";if(r!==void 0&&r!==a.prompt.id)return"이미 지난 선택입니다";if(n.kind!==a.prompt.kind)return"선택 종류가 맞지 않습니다";const o=a.map(n);return typeof o=="string"?o:(this.responses.push({seat:e,answer:n}),this.pending=null,this.core.duelSetResponse(this.handle,o),this.advance(),null)}surrender(e){this.finish(1-e,"surrender",`${this.seatLabel(e)}이(가) 항복했습니다.`)}forceEnd(e,n,r){this.finish(1-e,n,r)}finish(e,n,r){this.result||(this.result={winner:e,reason:n,text:r},this.pending=null,this.pushLog(null,{text:r,kind:"win"}))}name(e){return this.names.get(e)??`카드 ${e}`}descText(e){const n=BigInt(e);if(n===0n)return"";const r=Number(n>>20n),a=Number(n&0xfffffn);if(r>0&&this.labels.has(r))return this.labels.get(r)[a]??`${this.name(r)}의 효과`;const o=Number(n);return Cr[o]??Tr[o]??"효과"}ref(e){const n={c:this.seatOf(e.controller),l:e.location,s:e.sequence};return e.overlay_sequence!==void 0&&(n.l=e.location|g.OVERLAY,n.o=e.overlay_sequence),n}visibleCode(e,n,r){if(this.seatOf(n.controller)===r)return e;const o=n.location;return o&(g.DECK|g.HAND)?0:o&g.EXTRA?n.position!==void 0&&n.position&(P.FACEUP_ATTACK|P.FACEUP_DEFENSE)?e:0:n.position!==void 0&&n.position&(P.FACEDOWN_ATTACK|P.FACEDOWN_DEFENSE)?0:e}pcard(e,n){const r={ref:this.ref(e),code:this.visibleCode(e.code,e,n)};return e.position!==void 0&&(r.pos=e.position),e.description!==void 0&&(r.desc=this.descText(e.description)),r}buildPending(e){this.lastChooser=null,this.lastHint=null;const n=this.seatOf(e.player),r=this.hintFor[n];this.hintFor[n]=null;const a=(c,i)=>({msg:e,prompt:{...c,id:++this.promptSeq,player:n,hint:r},map:i}),o=(c,i)=>Number.isInteger(c)&&c>=0&&c<i;switch(e.type){case m.SELECT_IDLECMD:{this.pendSummon=!1;const c=[["summon",ut.SELECT_SUMMON,e.summons],["spsummon",ut.SELECT_SPECIAL_SUMMON,e.special_summons],["repos",ut.SELECT_POS_CHANGE,e.pos_changes],["mset",ut.SELECT_MONSTER_SET,e.monster_sets],["sset",ut.SELECT_SPELL_SET,e.spell_sets],["activate",ut.SELECT_ACTIVATE,e.activates]],i=[],f=c.flatMap(([E,C,d])=>d.map((S,H)=>(i.push({action:C,index:H}),{i:i.length-1,act:E,card:this.pcard(S,n)})));return a({kind:"idle",actions:f,canBattle:e.to_bp,canEnd:e.to_ep},E=>{if(E.kind!=="idle")return"잘못된 응답";if("phase"in E)return E.phase==="battle"&&e.to_bp?{type:v.SELECT_IDLECMD,action:ut.TO_BP,index:null}:E.phase==="end"&&e.to_ep?{type:v.SELECT_IDLECMD,action:ut.TO_EP,index:null}:"지금은 그 페이즈로 넘어갈 수 없습니다";if(!o(E.i,i.length))return"없는 선택지입니다";const C=i[E.i];if(C.action===ut.SELECT_SPECIAL_SUMMON){const d=e.special_summons[C.index];this.pendSummon=!!d&&(d.location&(g.SZONE|g.PZONE))!==0}return{type:v.SELECT_IDLECMD,...C}})}case m.SELECT_BATTLECMD:{const c=[],i=[...e.chains.map((f,E)=>(c.push({action:ht.SELECT_CHAIN,index:E}),{i:c.length-1,act:"activate",card:this.pcard(f,n)})),...e.attacks.map((f,E)=>(c.push({action:ht.SELECT_BATTLE,index:E}),{i:c.length-1,act:"attack",card:this.pcard(f,n),direct:f.can_direct}))];return a({kind:"battle",actions:i,canM2:e.to_m2,canEnd:e.to_ep},f=>f.kind!=="battle"?"잘못된 응답":"phase"in f?f.phase==="main2"&&e.to_m2?{type:v.SELECT_BATTLECMD,action:ht.TO_M2,index:null}:f.phase==="end"&&e.to_ep?{type:v.SELECT_BATTLECMD,action:ht.TO_EP,index:null}:"지금은 그 페이즈로 넘어갈 수 없습니다":o(f.i,c.length)?{type:v.SELECT_BATTLECMD,...c[f.i]}:"없는 선택지입니다")}case m.SELECT_CHAIN:{const c=e.selects.map((i,f)=>({i:f,card:this.pcard(i,n)}));return a({kind:"chain",options:c,forced:e.forced},i=>i.kind!=="chain"?"잘못된 응답":i.i===null?e.forced?"반드시 발동해야 하는 효과입니다":{type:v.SELECT_CHAIN,index:null}:o(i.i,c.length)?{type:v.SELECT_CHAIN,index:i.i}:"없는 선택지입니다")}case m.SELECT_EFFECTYN:{const c=this.pcard({...e,description:e.description},n);return a({kind:"effectyn",card:c},i=>i.kind==="effectyn"?{type:v.SELECT_EFFECTYN,yes:!!i.yes}:"잘못된 응답")}case m.SELECT_YESNO:return a({kind:"yesno",desc:this.descText(e.description)},c=>c.kind==="yesno"?{type:v.SELECT_YESNO,yes:!!c.yes}:"잘못된 응답");case m.SELECT_OPTION:{const c=e.options.map((i,f)=>({i:f,desc:this.descText(i)}));return a({kind:"option",options:c},i=>i.kind!=="option"||!o(i.i,c.length)?"없는 선택지입니다":(this.lastChooser=n,{type:v.SELECT_OPTION,index:i.i}))}case m.SELECT_CARD:case m.SELECT_TRIBUTE:{const c=e.selects.map(f=>this.pcard(f,n)),i=e.type===m.SELECT_TRIBUTE;return a({kind:"select",min:e.min,max:e.max,cancel:e.can_cancel,cards:c},f=>{if(f.kind!=="select")return"잘못된 응답";if(f.picks===null)return e.can_cancel?i?{type:v.SELECT_TRIBUTE,indicies:null}:{type:v.SELECT_CARD,indicies:null}:"취소할 수 없습니다";const E=[...new Set(f.picks)];return E.length!==f.picks.length||!E.every(C=>o(C,c.length))?"없는 카드를 골랐습니다":!i&&(E.length<e.min||E.length>e.max)?`${e.min}~${e.max}장을 골라야 합니다`:i?{type:v.SELECT_TRIBUTE,indicies:E}:{type:v.SELECT_CARD,indicies:E}})}case m.SELECT_UNSELECT_CARD:{const c=e.select_cards.map(f=>this.pcard(f,n)),i=e.unselect_cards.map(f=>this.pcard(f,n));return a({kind:"unselect",min:e.min,max:e.max,canFinish:e.can_finish,canCancel:e.can_cancel,select:c,unselect:i},f=>f.kind!=="unselect"?"잘못된 응답":f.i===null?e.can_finish||e.can_cancel?{type:v.SELECT_UNSELECT_CARD,index:null}:"아직 끝낼 수 없습니다":o(f.i,c.length+i.length)?{type:v.SELECT_UNSELECT_CARD,index:f.i}:"없는 카드를 골랐습니다")}case m.SELECT_SUM:{const c=E=>[E&65535,E>>>16].filter((C,d)=>d===0||C>0),i=e.selects_must.map(E=>({...this.pcard(E,n),value:c(E.amount)})),f=e.selects.map(E=>({...this.pcard(E,n),value:c(E.amount)}));return a({kind:"sum",target:e.amount,atLeast:e.select_max===1,min:e.min,max:e.max,must:i,cards:f},E=>{if(E.kind!=="sum")return"잘못된 응답";const C=[...new Set(E.picks)];return C.length!==E.picks.length||!C.every(d=>o(d,f.length))?"없는 카드를 골랐습니다":{type:v.SELECT_SUM,indicies:C}})}case m.SELECT_PLACE:case m.SELECT_DISFIELD:{const c=e.player,i=[],f=e.field_mask>>>0;for(const[C,d]of[[0,c],[16,1-c]]){for(let S=0;S<7;S++)f&1<<C+S||i.push({c:this.seatOf(d),l:g.MZONE,s:S});for(let S=0;S<8;S++)f&1<<C+8+S||i.push({c:this.seatOf(d),l:S===5?g.FZONE:S>=6?g.PZONE:g.SZONE,s:S>=6?S===6?0:1:S})}const E=e.type===m.SELECT_DISFIELD;return a({kind:"place",count:e.count,zones:i,disable:E},C=>{if(C.kind!=="place")return"잘못된 응답";if(C.zones.length!==e.count)return`${e.count}곳을 골라야 합니다`;const d=[];for(const S of C.zones){const H=i.find(Y=>Y.c===S.c&&Y.l===S.l&&Y.s===S.s);if(!H)return"고를 수 없는 존입니다";const L=H.l===g.FZONE||H.l===g.PZONE?g.SZONE:H.l,M=H.l===g.FZONE?5:H.l===g.PZONE?H.s===0?0:4:H.s;d.push({player:this.teamOf(H.c),location:L,sequence:M})}return E?{type:v.SELECT_DISFIELD,places:d}:{type:v.SELECT_PLACE,places:d}})}case m.SELECT_POSITION:{const c=[P.FACEUP_ATTACK,P.FACEDOWN_ATTACK,P.FACEUP_DEFENSE,P.FACEDOWN_DEFENSE].filter(i=>e.positions&i);return a({kind:"position",code:e.code,positions:c},i=>i.kind==="position"&&c.includes(i.position)?{type:v.SELECT_POSITION,position:i.position}:"고를 수 없는 표시 형식입니다")}case m.ANNOUNCE_NUMBER:{const c=e.options.map(i=>Number(i));return a({kind:"number",options:c},i=>i.kind==="number"&&o(i.i,c.length)?{type:v.ANNOUNCE_NUMBER,value:i.i}:"없는 선택지입니다")}default:return a({kind:"yesno",desc:"지원하지 않는 선택입니다. 계속하려면 예를 누르세요."},()=>this.fallbackResponse(e))}}fallbackResponse(e){switch(e.type){case m.ANNOUNCE_RACE:return{type:v.ANNOUNCE_RACE,races:[]};case m.ANNOUNCE_ATTRIB:return{type:v.ANNOUNCE_ATTRIB,attributes:[]};case m.ANNOUNCE_CARD:return{type:v.ANNOUNCE_CARD,card:0};default:return{type:v.SELECT_COUNTER,counters:[]}}}pushLog(e,n){const r={...n,turn:this.turn};(e===null||e===0)&&this.logs[0].push(r),(e===null||e===1)&&this.logs[1].push(r)}pushViewEvent(e){if(this.handle)for(const n of[0,1])this.pushEvent(n,e(this.buildView(n)))}pushEvent(e,n){(e===null||e===0)&&this.events[0].push(n),(e===null||e===1)&&this.events[1].push(n)}who(e,n){return this.seatOf(e)===n?"나":"상대"}perSeat(e,n){for(const r of[0,1]){const a=e(r);a&&this.pushLog(r,{text:a,kind:n})}}isPublicPlace(e,n){const r=e.location;return r&g.GRAVE?!0:r&(g.MZONE|g.SZONE|g.REMOVED|g.EXTRA)?!!(e.position&(P.FACEUP_ATTACK|P.FACEUP_DEFENSE))||this.seatOf(e.controller)===n:r&g.HAND?this.seatOf(e.controller)===n:!1}handleMessage(e){switch(e.type){case m.HINT:{const n=this.seatOf(e.player);if(e.hint_type===Nr){const r=this.descText(e.hint);this.hintFor[n]=r&&r!=="효과"?r:null}else if(e.hint_type===Ir||e.hint_type===hr){const r=this.descText(e.hint);if(r&&r!=="효과"){const a=this.lastChooser??1-n;this.lastHint!==r&&this.perSeat(o=>`${o===a?"내가":"상대가"} 고른 것: ${r}`,"info"),this.lastHint=r}}else e.hint_type;return}case m.NEW_TURN:this.turn++,this.turnTeam=e.player,this.pushEvent(null,{t:"turn",turn:this.turn,seat:this.seatOf(e.player)}),this.perSeat(n=>`── ${this.turn}턴: ${this.who(e.player,n)==="나"?"나의 턴":"상대의 턴"} ──`,"turn");return;case m.NEW_PHASE:this.phase=e.phase,this.pushLog(null,{text:pr[e.phase]??"페이즈",kind:"phase"}),this.pushEvent(null,{t:"phase",phase:e.phase});return;case m.DRAW:this.perSeat(n=>this.seatOf(e.player)===n?`드로우: ${e.drawn.map(a=>this.name(a.code)).join(", ")}`:`상대가 ${e.drawn.length}장 드로우`,"move");for(const n of[0,1]){const r=this.seatOf(e.player);this.pushEvent(n,{t:"draw",seat:r,codes:e.drawn.map(a=>r===n||a.position&(P.FACEUP_ATTACK|P.FACEUP_DEFENSE)?a.code:0)})}return;case m.SUMMONING:this.pushEvent(null,{t:"summon",code:e.code,seat:this.seatOf(e.controller),how:"normal"}),this.perSeat(n=>`${this.who(e.controller,n)}: 「${this.name(e.code)}」 일반 소환`,"summon");return;case m.SPSUMMONING:this.pendSummon?this.pendCodes.push({code:e.code,seat:this.seatOf(e.controller)}):this.pushEvent(null,{t:"summon",code:e.code,seat:this.seatOf(e.controller),how:"special"}),this.perSeat(n=>`${this.who(e.controller,n)}: 「${this.name(e.code)}」 ${this.pendSummon?"펜듈럼":"특수"} 소환`,"summon");return;case m.SPSUMMONED:for(const n of this.pendCodes)this.pushEvent(null,{t:"summon",code:n.code,seat:n.seat,how:"pendulum"});this.pendCodes=[],this.pendSummon=!1;return;case m.FLIPSUMMONING:this.pushEvent(null,{t:"summon",code:e.code,seat:this.seatOf(e.controller),how:"flip"}),this.perSeat(n=>`${this.who(e.controller,n)}: 「${this.name(e.code)}」 반전 소환`,"summon");return;case m.SET:this.perSeat(n=>{const r=this.seatOf(e.controller)===n,a=e.location&g.MZONE?"몬스터":"마법/함정";return r?`나: 「${this.name(e.code)}」 세트`:`상대: ${a} 1장 세트`},"summon");return;case m.CHAINING:{const n=this.ref(e),r=this.descText(e.description);this.perSeat(o=>`${this.who(e.controller,o)}: 「${this.name(e.code)}」 발동${r&&r!=="효과"?` (${r})`:""} [체인 ${e.chain_size}]`,"activate");const a={t:"activate",ref:n,code:e.code,seat:this.seatOf(e.controller),n:e.chain_size,desc:r&&r!=="효과"?r:""};this.pushViewEvent(o=>({...a,view:o}));return}case m.CHAIN_SOLVING:this.pushViewEvent(n=>({t:"solving",n:e.chain_size,view:n}));return;case m.CHAIN_SOLVED:this.pushViewEvent(n=>({t:"solved",n:e.chain_size,view:n}));return;case m.CHAIN_END:this.pushEvent(null,{t:"chainEnd"});return;case m.CHAIN_NEGATED:this.pushEvent(null,{t:"negated",n:e.chain_size}),this.pushLog(null,{text:`체인 ${e.chain_size}의 발동이 무효가 되었습니다`,kind:"activate"});return;case m.CHAIN_DISABLED:this.pushEvent(null,{t:"negated",n:e.chain_size}),this.pushLog(null,{text:`체인 ${e.chain_size}의 효과가 무효가 되었습니다`,kind:"activate"});return;case m.MOVE:{const{to:n}=e,r=c=>({...c,location:c.location|(c.overlay_sequence!==void 0?g.OVERLAY:0)}),a=r(e.from),o=r(n);{const c=!(o.position&(P.FACEDOWN_ATTACK|P.FACEDOWN_DEFENSE)),i=o.location&g.GRAVE?"grave":o.location&g.REMOVED?"banished":o.location&g.EXTRA&&c?"extra":null,f=a.location&(g.GRAVE|g.REMOVED|g.EXTRA);if(i==="grave"&&a.location&g.EXTRA&&Number(e.reason??0)&67108864&&e.card)for(const E of[0,1]){const C=this.events[E];for(let d=C.length-1;d>=0;d--){const S=C[d];if(S.t==="toGrave"&&S.pile==="extra"&&S.code===e.card){C[d]={...S,pile:"grave"};break}}}if(i&&!f&&e.card){const E=Number(e.reason??0);this.pushEvent(null,{t:"toGrave",code:i==="banished"&&!c?0:e.card,from:this.ref(e.from),seat:this.seatOf(o.controller),destroyed:(E&1)!==0,pile:i})}}if(a.location===o.location&&a.controller===o.controller||o.location&g.MZONE&&!(a.location&g.MZONE))return;if(a.location&g.OVERLAY&&o.location&g.GRAVE){this.perSeat(c=>`${this.who(a.controller,c)}: 엑시즈 소재 「${this.name(e.card)}」 제거`,"move");return}if(o.location&g.OVERLAY)return;this.perSeat(c=>{const f=(this.isPublicPlace(a,c)||this.isPublicPlace(o,c))&&e.card?`「${this.name(e.card)}」`:"카드 1장",E=o.location&g.GRAVE?"묘지로":o.location&g.REMOVED?o.position&(P.FACEDOWN_ATTACK|P.FACEDOWN_DEFENSE)?"뒷면으로 제외":"제외":o.location&g.HAND?"패로":o.location&g.DECK?"덱으로":o.location&g.EXTRA?"엑스트라 덱으로":o.location&g.SZONE?"마법/함정 존으로":jt[o.location]??"",C=jt[a.location]??"";return`${this.who(a.controller,c)}: ${f} ${C}→${E}`},"move");return}case m.POS_CHANGE:{this.perSeat(c=>`${this.who(e.controller,c)}: 「${this.name(e.code)}」 표시 형식 변경`,"move");const n=P.FACEUP_DEFENSE|P.FACEDOWN_DEFENSE,r=P.FACEDOWN_ATTACK|P.FACEDOWN_DEFENSE,a=e.position&n?"def":"atk",o=(e.prev_position&r)!==0&&(e.position&r)===0;e.location&g.MZONE&&this.pushEvent(null,{t:"pos",ref:{c:this.seatOf(e.controller),l:e.location,s:e.sequence},seat:this.seatOf(e.controller),to:a,flip:o});return}case m.DAMAGE:{const n=this.seatOf(e.player);this.lp[n]=Math.max(0,this.lp[n]-e.amount),this.perSeat(r=>`${n===r?"나":"상대"}: ${e.amount} 데미지 (LP ${this.lp[n]})`,"lp"),this.pushEvent(null,{t:"damage",seat:n,amount:e.amount});return}case m.PAY_LPCOST:{const n=this.seatOf(e.player);this.lp[n]=Math.max(0,this.lp[n]-e.amount),this.perSeat(r=>`${n===r?"나":"상대"}: LP ${e.amount} 지불 (LP ${this.lp[n]})`,"lp"),this.pushEvent(null,{t:"damage",seat:n,amount:e.amount});return}case m.RECOVER:{const n=this.seatOf(e.player);this.lp[n]+=e.amount,this.perSeat(r=>`${n===r?"나":"상대"}: LP ${e.amount} 회복 (LP ${this.lp[n]})`,"lp"),this.pushEvent(null,{t:"recover",seat:n,amount:e.amount});return}case m.LPUPDATE:{const n=this.seatOf(e.player);this.lp[n]=e.lp;return}case m.ATTACK:{const n=this.ref(e.card),r=e.target?this.ref(e.target):null;this.perSeat(a=>`${this.who(e.card.controller,a)}: 공격 선언${r?"":" (직접 공격)"}`,"battle"),this.pushViewEvent(a=>({t:"attack",from:n,to:r,view:a}));return}case m.BATTLE:{this.pushEvent(null,{t:"battle",from:this.ref(e.card),to:e.target&&e.target.location?this.ref(e.target):null});return}case m.EQUIP:return;case m.CONFIRM_CARDS:{const n=this.seatOf(e.player),r=e.cards.map(i=>i.code),a=new Set(e.cards.map(i=>this.seatOf(i.controller))),o=e.cards.some(i=>i.location&g.HAND);this.pushEvent(n,{t:"reveal",codes:r,seat:n,title:a.has(n)&&a.size===1?"확인한 카드":"상대의 카드"}),this.pushLog(n,{text:`확인: ${r.map(i=>`「${this.name(i)}」`).join(", ")}`,kind:"info"});const c=1-n;a.has(c)&&this.pushLog(c,{text:o?`상대가 나의 패 ${r.length}장을 확인했습니다`:`상대가 카드 ${r.length}장을 확인했습니다`,kind:"info"});return}case m.WIN:{const n=this.seatOf(e.player),r=e.reason===2?"deckout":e.reason===1?"lp":"effect",a=this.seatLabel(1-n),o=e.player>=2?"무승부입니다.":e.reason===2?`${a}의 덱이 없어 드로우하지 못했습니다. ${this.seatLabel(n)} 승리.`:e.reason===1?`${a}의 LP가 0이 되었습니다. ${this.seatLabel(n)} 승리.`:`카드 효과로 ${this.seatLabel(n)}이(가) 이겼습니다.`;this.finish(e.player>=2?null:n,r,o);return}default:return}}cardView(e,n,r,a){var M;if(!e||e.code===void 0)return null;const o=e,c=o.position??0,i=this.seatOf(n),f=!!(c&(P.FACEUP_ATTACK|P.FACEUP_DEFENSE));let E;if(i===a?E=!0:r&g.HAND?E=!!o.isPublic:r&g.GRAVE?E=!0:E=f,!E)return{code:0,pos:r&g.MZONE?c:P.FACEDOWN_ATTACK};const C=this.cardsById.get(o.code),d=r&g.MZONE?c:!f&&r&(g.SZONE|g.REMOVED|g.EXTRA)?P.FACEDOWN_ATTACK:P.FACEUP_ATTACK,S={code:o.code,pos:d},H=C?C.types.includes("monster"):!!((o.type??0)&1),L=!!(r&g.MZONE);return H&&(L||r&(g.HAND|g.GRAVE|g.REMOVED|g.EXTRA))&&(S.atk=o.attack,S.def=o.defense,S.baseAtk=o.baseAttack,S.baseDef=o.baseDefense,o.link&&o.link.rating?S.link=o.link.rating:o.rank?S.rank=o.rank:o.level&&(S.level=o.level)),o.leftScale!==void 0&&(C!=null&&C.types.includes("pendulum"))&&(S.scaleL=o.leftScale,S.scaleR=o.rightScale),(M=o.overlayCards)!=null&&M.length&&(S.overlays=o.overlayCards),o.equipCard&&(S.equipTo={c:this.seatOf(o.equipCard.controller),l:o.equipCard.location,s:o.equipCard.sequence}),o.alias&&o.alias!==o.code&&(S.nameAs=o.alias),r&(g.MZONE|g.SZONE)&&(o.status??0)&1&&(S.disabled=!0),S}queryLoc(e,n){return this.core.duelQueryLocation(this.handle,{flags:Or,controller:e,location:n})}buildView(e){const n=[0,1].map(a=>{const o=this.teamOf(a),c=L=>this.queryLoc(o,L),i=L=>M=>this.cardView(M,o,L,e),f=L=>L.filter(M=>M!==null),E=c(g.EXTRA),C=f(E.map(i(g.EXTRA))).filter(L=>L.code!==0),d=c(g.MZONE).map(i(g.MZONE)),S=c(g.SZONE).map(i(g.SZONE));return{lp:this.lp[a],hand:f(c(g.HAND).map(i(g.HAND))),deck:this.core.duelQueryCount(this.handle,o,z.DECK),...a===e?{deckList:c(g.DECK).map(L=>Number((L==null?void 0:L.code)??0)).filter(L=>L>0).sort((L,M)=>L-M)}:{},extra:C,extraCount:E.length,grave:f(c(g.GRAVE).map(i(g.GRAVE))),banished:f(c(g.REMOVED).map(i(g.REMOVED))),mzone:Array.from({length:7},(L,M)=>d[M]??null),szone:Array.from({length:6},(L,M)=>S[M]??null)}}),r=this.core.duelQueryField(this.handle).chain.map(a=>({code:a.code,controller:this.seatOf(a.controller),ref:{c:this.seatOf(a.controller),l:a.location,s:a.sequence},desc:this.descText(a.description)}));return{you:e,turn:this.turn,turnPlayer:this.seatOf(this.turnTeam),phase:this.phase,players:n,chain:r}}stateFor(e,n){const r=this.pending&&this.pending.prompt.player===e?this.pending.prompt:null,a=this.pending&&this.pending.prompt.player!==e?this.pending.prompt.player:null,o=this.events[e];return n!=null&&n.keepEvents||(this.events[e]=[]),{view:this.buildView(e),prompt:r,waitingFor:a,log:this.logs[e].slice(),events:o,result:this.result}}debugField(){return this.core.duelQueryField(this.handle)}}function Dr(t="hard"){return{level:t,lastPromptId:-1,attempt:0,turn:-1,used:new Map,lastCode:0,lastAct:""}}const l={sky:"스카이블루 · 확격보",cat:"플라워캣 · 확격보",rout:"확격보 라우트",kiya:"확격보 끼야",escape:"확격보 - 탈출",secure:"확격보 - 확보",isolate:"확격보 - 격리",protect:"확격보 - 보호",lab:"확격보 연구소",chaduk:"확격보 · 차덕",A:"확격보 · 스카이블루 A",B:"확격보 · 스카이블루 B",chamong:"확격보 · 차몽",BA:"확격보 · 스카이블루 BA"},_={sky:"스카이블루 • BS",cat:"플라워캣 • BS",rout:"BS 라우트",BC:"스카이블루 • BC",bell:"BS 벨",ADH:"바이오 코어 ADH",A:"바이오 코어 A",D:"바이오 코어 D",H:"바이오 코어 H",planning:"BS 플래닝"},T={sky:"스카이블루 · DH",cat:"플라워캣 · DH",rem:"레밍턴 · DH",chaduk:"DH 차덕",sieun:"DH 시은",cat2:"DH D 고양이",scissors:"DH D 가위",fuse:"마인화",bug:"버그의 마인",sciMa:"가위의 마인",sight:"DH 시선",ribbon:"DH 리본",revenge:"DH 리벤지",bugTrap:"DH 버그"},Lr=[T.chaduk,T.fuse,T.rem,T.sight,T.sieun,T.cat],$t=["가위의 마인","버그의 마인","확격보 · 스카이블루 BA","확격보 · 차몽","바이오 코어 ADH"],Gr=["스카이블루","플라워캣","라우트","벨"],Jt={[l.chaduk]:[l.chaduk,l.sky,l.cat,l.rout,l.kiya],[l.A]:[l.sky,l.chaduk],[l.B]:[l.cat,l.rout,l.kiya,l.sky],[l.chamong]:[l.kiya,l.rout,l.sky,l.cat],[l.BA]:[l.chamong,l.A,l.B,l.kiya,l.rout,l.sky,l.cat],[_.bell]:[_.A,_.H,_.D,_.sky,_.cat,_.rout],[_.ADH]:[_.A,_.D,_.H,_.bell],[T.scissors]:[T.cat2,T.cat,T.sky,T.chaduk,T.rem],[T.cat2]:[T.cat,T.sky,T.chaduk],[T.fuse]:[T.chaduk,T.sky,T.cat2,T.sieun,T.scissors,T.cat,T.rem]},te={[l.escape]:[l.cat,l.rout,l.sky,l.kiya],[l.B]:[l.rout,l.sky,l.kiya,l.cat],[l.sky]:[l.kiya,l.cat,l.rout],[l.secure]:[l.kiya,l.rout,l.cat,l.sky],[_.D]:[_.H,_.A,_.D],[_.ADH]:[_.BC],[_.cat]:[_.sky,_.rout,_.A],[T.fuse]:[T.sciMa,T.bug],[T.scissors]:[T.sieun,T.rem,T.cat,T.chaduk],[T.bug]:[T.rem,T.sieun,T.cat],[T.sciMa]:[T.rem,T.cat,T.sieun,T.sky],[T.ribbon]:[T.sky,T.cat,T.rem],[T.cat2]:[T.chaduk,T.sieun,T.rem,T.cat,T.sky],default:[l.rout,l.cat,l.kiya,l.sky,_.A,_.H,_.D,T.rem,T.sieun]},Mr={[_.A]:[_.D,_.H,_.sky,_.cat],[_.bell]:[_.BC,_.D,_.H,_.A],[_.cat]:[_.A,_.D,_.H,_.planning],[_.sky]:[_.cat,_.rout,_.BC,_.planning],[_.rout]:[_.A,_.D,_.cat],[T.sky]:[T.sight,T.chaduk,T.sieun,T.rem,T.cat],[T.sight]:[T.rem,T.chaduk,T.sieun,T.cat],[T.chaduk]:[T.fuse],[T.sieun]:[T.fuse],[l.cat]:[l.sky,l.cat]};function ee(t,e,n,r){if(n.turn!==t.turn&&(t.turn=n.turn,t.used.clear()),t.attempt=e.id===t.lastPromptId||e.retry?t.attempt+1:0,t.lastPromptId=e.id,e.kind!=="idle"||r.kind!=="idle"||!("i"in r))return;const a=r.i,o=e.actions.find(i=>i.i===a);if(!o)return;const c=`${o.card.code}:${o.act}:${o.card.desc??""}`;t.used.set(c,(t.used.get(c)??0)+1),t.lastCode=o.card.code,t.lastAct=o.act}function Ot({prompt:t,view:e,cards:n,mem:r}){const a=t.player,o=1-a;if(e.turn!==r.turn&&(r.turn=e.turn,r.used.clear()),r.attempt=t.id===r.lastPromptId||t.retry?r.attempt+1:0,r.lastPromptId=t.id,r.attempt>=3)return xr(t,r.attempt);const c=r.level==="expert"||r.level==="master"||r.level==="transcend"?"hard":r.level??"hard",i=u=>{var s;return((s=n.get(u))==null?void 0:s.name)??""},f=u=>n.get(u),E=e.players[a],C=e.players[o],d=u=>E.mzone.some(s=>s&&i(s.code)===u),S=u=>E.hand.some(s=>i(s.code)===u),H=u=>E.extra.some(s=>i(s.code)===u),L=u=>{const s=e.players[u.c];return u.l&g.MZONE?s.mzone[u.s]??null:u.l&(g.SZONE|g.PZONE|g.FZONE)?s.szone[u.l&g.PZONE?u.s?4:0:u.l&g.FZONE?5:u.s]??null:null},M=u=>(u==null?void 0:u.atk)??0,Y=E.deck<=6,j=()=>C.mzone.some(u=>u&&!(u.pos&(P.FACEDOWN_DEFENSE|P.FACEDOWN_ATTACK)))||C.szone.some(u=>u&&!!u.code&&!(u.pos&(P.FACEDOWN_DEFENSE|P.FACEDOWN_ATTACK))),$=()=>[...r.used.keys()].some(u=>/:(summon|mset):/.test(u)),x=()=>S(_.A)||d(_.A),b=u=>{var s;return(((s=f(u))==null?void 0:s.archetypes)??[]).includes("HGB")},J=(u=l.sky)=>E.grave.some(s=>i(s.code)===u)||E.banished.some(s=>i(s.code)===u),tt=()=>!S(l.sky)&&!d(l.sky)&&!E.szone.some(u=>u&&i(u.code)===l.sky)&&!J()&&!d(l.A)&&!d(l.chaduk),Tt=(u,s,I,R)=>{const G=i(u);if(!b(u))return-1;if(s&g.FZONE||s&g.SZONE&&I===5)return G===l.lab?0:-1;if(s&(g.SZONE|g.PZONE))return!!(s&g.PZONE)||I===0||I===4?d(l.chamong)?3:-1:G===l.escape||G===l.secure?-1:G===l.isolate?1:G===l.protect?2:2.5;if(s&g.MZONE){if(G===l.rout&&(R??1)<9)return 4;if(G===l.cat&&!S(l.sky)&&!d(l.sky)&&!E.szone.some(A=>A&&i(A.code)===l.sky))return 5;if(G===l.kiya&&d(l.chamong))return 6}return-1},it=()=>{const u=[];return E.mzone.forEach((s,I)=>{if(s){const R=Tt(s.code,g.MZONE,I,s.level);R>=0&&u.push(R)}}),E.szone.forEach((s,I)=>{if(s&&s.code){const R=Tt(s.code,I===5?g.FZONE:g.SZONE,I);R>=0&&u.push(R)}}),u},Ft=()=>E.mzone.some(u=>u&&i(u.code)!==l.chaduk&&i(u.code)!==l.sky&&(u.level??0)<9&&b(u.code)),at=u=>{var A,N,p;const s=i(u.code),I=L(u.ref);let G={[l.BA]:100,[l.A]:90,[l.B]:90,[l.chamong]:60,[l.chaduk]:55,[l.kiya]:35,[l.cat]:30,[l.sky]:40,[l.rout]:20,[_.BC]:100,[_.ADH]:70,[_.bell]:55,[_.A]:50,[_.D]:45,[_.H]:40,[T.bug]:95,[T.sciMa]:90,[T.sight]:75,[T.scissors]:65,[T.fuse]:60,[T.ribbon]:55,[T.chaduk]:50,[T.sieun]:45,[T.rem]:42,[T.cat]:38,[T.sky]:36}[s]??((A=f(u.code))!=null&&A.types.includes("monster")?30+M(I)/200:25);return s===l.rout&&(I==null?void 0:I.level)===1&&(G=5),u.ref.l&(g.SZONE|g.PZONE)&&(G=I!=null&&I.equipTo?60:Math.min(G,15)),d(l.A)&&s!==l.A&&((p=(N=f(u.code))==null?void 0:N.archetypes)!=null&&p.includes("HGB"))&&u.ref.l&(g.MZONE|g.SZONE)&&(G-=40),G},Ht=u=>r.used.get(u)??0,Dt=(u,s,I)=>{const R=`${u}:${s}:${I??""}`;r.used.set(R,Ht(R)+1),r.lastCode=u,r.lastAct=s};switch(t.kind){case"idle":{const u=ge();return u?(Dt(u.card.code,u.act,u.card.desc),{kind:"idle",i:u.i}):t.canBattle&&e.turn>1&&E.mzone.some(s=>s&&!(s.pos&P.FACEDOWN_DEFENSE)&&(s.atk??0)>0)?{kind:"idle",phase:"battle"}:t.canEnd?{kind:"idle",phase:"end"}:t.canBattle?{kind:"idle",phase:"battle"}:{kind:"idle",i:t.actions[0].i}}case"battle":{const u=t.actions.find(s=>s.act==="attack"&&Oe(s.card,s.direct));return u?(Dt(u.card.code,"attack"),{kind:"battle",i:u.i}):t.canM2?{kind:"battle",phase:"main2"}:{kind:"battle",phase:"end"}}case"chain":{if(t.forced)return{kind:"chain",i:t.options[0].i};const u=e.chain.at(-1),s=!!u&&u.controller===o,I=e.turnPlayer===a,R=t.options.map(G=>{const A=i(G.card.code),N=G.card.desc??"";let p=-1;return Gr.includes(A)&&c!=="hard"?p=-1:/무효/.test(N)?p=s&&c!=="easy"?90:-1:A===l.isolate?p=s||!I&&C.mzone.some(Boolean)?60:-1:A===l.protect?p=!I&&e.phase>=8&&e.phase<=128?70:-1:A==="확보하고, 격리하고, 보호하라!"?p=C.mzone.some(Boolean)||C.szone.some(Boolean)?55:-1:A===T.revenge?p=s&&j()?72:-1:A===_.ADH&&N.includes("④")?p=!I&&(C.mzone.some(Boolean)||C.szone.some(Boolean))&&(s||e.phase===8)?74:-1:A===_.A&&N.includes("④")?p=!I&&C.mzone.some(O=>O&&(O.atk??0)>0)&&(s||e.phase===8)?70:-1:A===_.D&&N.includes("③")?p=!I&&C.mzone.some(O=>O&&(O.def??0)>0)&&(s||e.phase===8)?65:-1:A===_.H&&N.includes("②")?p=!I&&s&&(C.mzone.some(O=>O&&!(O.pos&P.FACEDOWN_DEFENSE))||C.szone.some(Boolean))?78:-1:A===l.escape&&N.includes("②")?p=t.options.some(U=>i(U.card.code)===l.BA)||e.chain.some(U=>i(U.code)===l.BA)?-1:50:A===l.escape?p=-1:A===l.rout&&N.includes("③")?p=s?80:-1:A===l.A&&/보호/.test(N)?p=!I&&s?75:-1:A==="플라워캣"?p=I||c!=="hard"?-1:85:A==="라우트"||A==="스카이블루"||A==="벨"?p=s&&c==="hard"?88:-1:c==="easy"&&!I?p=-1:(I||u)&&(p=40),p>0&&p<80&&Y&&/덱/.test(N)&&(p=-1),{o:G,s:p}}).filter(G=>G.s>0&&Ht(`${G.o.card.code}:chain:${G.o.card.desc??""}`)<3).sort((G,A)=>A.s-G.s);return R.length?(Dt(R[0].o.card.code,"chain",R[0].o.card.desc),{kind:"chain",i:R[0].o.i}):{kind:"chain",i:null}}case"effectyn":return Dt(t.card.code,"effectyn",t.card.desc),{kind:"effectyn",yes:!0};case"yesno":return/무효/.test(t.desc)&&!C.mzone.some(Boolean)&&!C.szone.some(Boolean)?{kind:"yesno",yes:!1}:{kind:"yesno",yes:!0};case"option":{if(i(r.lastCode)===T.cat){const s=t.options.find(I=>I.desc.includes((C.mzone.some(Boolean)||C.szone.some(Boolean))&&(S(T.ribbon)||E.szone.some(R=>R&&i(R.code)===T.ribbon))?"파괴":"세트"));if(s)return{kind:"option",i:s.i}}if(i(r.lastCode)===l.chaduk){const s=t.options.find(I=>I.desc.includes("마법"));if(s)return{kind:"option",i:s.i}}if(i(r.lastCode)===l.lab){const s=t.options.find(I=>I.desc.includes(S(l.secure)?"세트":"패에 넣"));if(s)return{kind:"option",i:s.i}}if(i(r.lastCode)===T.revenge){const s=t.options.find(I=>I.desc.includes(j()?"무효":"패에 넣"));if(s)return{kind:"option",i:s.i}}if(i(r.lastCode)===l.secure&&tt()){const s=t.options.find(I=>I.desc.includes("패에 넣"));if(s)return{kind:"option",i:s.i}}if(i(r.lastCode)===l.cat&&d(l.chamong)){const s=t.options.find(I=>I.desc.includes("패에 넣는다"));if(s)return{kind:"option",i:s.i}}const u=["9로","엑스트라 덱에 앞면","특수 소환한다",'"확격보" 몬스터 특수 소환',"패에 넣는다","파괴"];for(const s of u){const I=t.options.find(R=>R.desc.includes(s));if(I)return{kind:"option",i:I.i}}return{kind:"option",i:t.options[0].i}}case"select":return{kind:"select",picks:Ne(t.cards,t.min,t.max,t.hint??"")};case"unselect":{const u=t.hint??"",s=/파괴|제외|릴리스|버릴|묘지로|되돌릴/.test(u)&&t.select.every(R=>R.ref.c===a);if(t.canFinish&&(t.select.length===0||!u.includes("소재")&&(s?t.unselect.length>=t.min:t.unselect.length>=t.max)))return{kind:"unselect",i:null};const I=Vt(t.select,u);if(!I.length)return{kind:"unselect",i:null};if(t.canFinish&&u.includes("소재")){const R=Jt[i(r.lastCode)],G=I[0];if(!R||!R.includes(i(t.select[G].code)))return{kind:"unselect",i:null}}return{kind:"unselect",i:I[0]}}case"sum":{const u=[];let s=t.must.reduce((R,G)=>R+G.value[0],0);const I=t.cards.map((R,G)=>G).sort((R,G)=>at(t.cards[R])-at(t.cards[G]));for(const R of I){if(s>=t.target)break;u.push(R),s+=t.cards[R].value[0]}return{kind:"sum",picks:u}}case"place":{const u=i(r.lastCode)===T.fuse?[5,6,2,1,3,0,4]:[2,1,3,0,4,5,6];return{kind:"place",zones:[...t.zones].sort((I,R)=>u.indexOf(I.s)-u.indexOf(R.s)).slice(0,t.count)}}case"position":{const u=f(t.code);return{kind:"position",position:(((u==null?void 0:u.def)??0)>((u==null?void 0:u.atk)??0)&&((u==null?void 0:u.atk)??0)<1600?[P.FACEUP_DEFENSE,P.FACEDOWN_DEFENSE]:[P.FACEUP_ATTACK]).find(G=>t.positions.includes(G))??t.positions[0]}}case"number":return{kind:"number",i:0}}function ge(){var zt;if(t.kind!=="idle")return null;const u=t.actions.filter(h=>Ht(`${h.card.code}:${h.act}:${h.card.desc??""}`)<2&&!(Y&&/덱/.test(h.card.desc??""))),s=(h,B,et)=>u.find(ft=>ft.act===h&&i(ft.card.code)===B&&(!et||(ft.card.desc??"").includes(et))),I=E.grave.filter(h=>{var B,et,ft;return((et=(B=f(h.code))==null?void 0:B.archetypes)==null?void 0:et.includes("HGB"))&&((ft=f(h.code))==null?void 0:ft.types.includes("monster"))}).length,R=E.mzone.filter(h=>h&&h.level===9&&i(h.code)!==l.chaduk).length;if(c==="easy"){const h=u.filter(B=>B.act!=="sset"&&B.act!=="mset"&&B.act!=="repos");return!h.length||Math.random()<.25?null:h[Math.floor(Math.random()*h.length)]}const G=C.mzone.some(Boolean)||C.szone.some(Boolean);if(C.mzone.some(h=>h&&!(h.pos&(P.FACEDOWN_DEFENSE|P.FACEDOWN_ATTACK))&&$t.includes(i(h.code)))&&e.phase!==8){const h=s("activate",l.isolate);if(h)return h}const N=S(_.A)||d(_.A),p=E.grave.some(h=>i(h.code)===_.A)||E.banished.some(h=>i(h.code)===_.A),O=E.mzone.some(h=>h&&[_.H,_.D,_.sky,_.cat,_.rout].includes(i(h.code))&&!(h.pos&P.FACEDOWN_DEFENSE)),U=N||S(_.cat)||S(_.rout)||S(_.D)||S(_.sky),ct=[!N&&!p&&s("activate",_.cat,"펜듈럼 존"),!N&&!p&&s("activate",_.cat,"펜듈럼:"),!N&&!p&&!d(_.D)&&s("spsummon",_.rout),!N&&!p&&s("activate",_.rout,"②"),s("spsummon",_.A),s("summon",_.D),d(_.D)&&s("activate",_.D,"②"),!N&&!S(_.D)&&s("summon",_.sky),!N&&s("summon",_.cat),d(_.A)&&!O&&S(_.BC)&&s("activate",_.BC,"펜듈럼 존"),d(_.A)&&!O&&s("activate",_.BC,"펜듈럼:"),d(_.A)&&!O&&s("summon",_.H),d(_.A)&&!O&&s("spsummon",_.rout),d(_.A)&&s("spsummon",_.bell),s("spsummon",_.ADH),S(_.BC)&&s("activate",_.ADH,"①"),!U&&S(_.BC)&&s("activate",_.BC,"펜듈럼 존"),!d(_.A)&&s("activate",_.BC,"펜듈럼:"),s("activate",_.sky,"②"),s("spsummon",_.rout),s("activate",_.rout,"②")].find(h=>!!h);if(ct)return ct;const X=E.mzone.filter(h=>{var B,et;return h&&((et=(B=f(h.code))==null?void 0:B.archetypes)==null?void 0:et.includes("DH"))}).length,St=E.szone.some(h=>h&&i(h.code)===T.sight),Kt=d(T.sciMa)||d(T.bug),qt=[s("summon",T.sky),S(T.sight)&&!St&&s("activate",T.sight,"①"),s("activate",T.rem,"①"),s("activate",T.cat,"①"),s("activate",T.ribbon),!Kt&&X>=2&&!d(T.cat2)&&!d(T.scissors)&&s("spsummon",T.cat2),d(T.cat2)&&s("activate",T.cat2,"①"),!Kt&&d(T.cat2)&&X>=2&&s("spsummon",T.scissors),(G||St)&&s("activate",T.sieun,"①"),s("activate",T.fuse),s("activate",T.bug,"②"),G&&s("activate",T.sciMa,"②")].find(h=>!!h);if(qt)return qt;const he=h=>h&&h.card.ref.l&g.HAND?h:void 0,me=!!E.szone[5],Re=[...r.used.keys()].some(h=>i(Number(h.split(":")[0]))===l.secure&&h.includes(":activate:")),Zt=u.find(h=>h.act==="sset"&&[l.isolate,l.protect,"확보하고, 격리하고, 보호하라!"].includes(i(h.card.code))),Fe=()=>{var h;return((h=E.mzone.find(B=>B&&i(B.code)===l.chaduk))==null?void 0:h.level)??0},De=()=>!E.szone[0]||!E.szone[4],wt=[!me&&he(s("activate",l.lab)),s("summon",l.rout),!d(l.sky)&&!d(l.A)&&!d(l.BA)&&s("activate",l.sky,"펜듈럼 존"),s("activate",l.sky,"펜듈럼:"),tt()&&it().length>0&&s("activate",l.secure),tt()&&S(l.secure)&&!it().length&&!s("summon",l.rout)&&(Zt||s("summon",l.cat)),s("spsummon",l.cat),d(l.cat)&&d(l.sky)&&!d(l.chaduk)&&!d(l.A)&&s("spsummon",l.chaduk),d(l.chaduk)&&d(l.sky)&&Fe()!==9&&De()&&s("activate",l.chaduk,"③"),s("activate",l.chaduk,"펜듈럼"),d(l.chaduk)&&d(l.sky)&&!Ft()&&s("activate",l.sky,"②")&&(s("spsummon",l.kiya)||s("summon",l.cat)||it().length>0&&s("activate",l.secure)||S(l.secure)&&!it().length&&Zt||!S(l.secure)&&!Re&&it().length>0&&s("activate",l.lab,"②")),d(l.chaduk)&&s("activate",l.sky,"②"),d(l.chaduk)&&s("spsummon",l.A),d(l.A)&&R>=1&&I>=1&&s("activate",l.escape,"①"),s("spsummon",l.B),d(l.B)&&s("activate",l.B,"②"),d(l.A)&&d(l.B)&&s("spsummon",l.chamong),d(l.chamong)&&E.lp>3e3&&s("activate",l.chamong,"②"),d(l.chamong)&&s("activate",l.cat,"펜듈럼:"),it().length>0&&s("activate",l.secure),s("spsummon",l.BA),s("activate",l.A,"②"),s("activate",l.chaduk,"③")].find(h=>!!h);return wt||(((zt=u.map(h=>{const B=f(h.card.code),et=(B==null?void 0:B.name)??"",ft=(B==null?void 0:B.types)??[];let nt=0;if(h.act==="activate")et===l.isolate||et===l.protect||et===T.revenge?nt=-1:et===l.secure?nt=it().length?10:-1:et===_.planning&&(h.card.desc??"").includes("①")?nt=[...E.mzone,...E.szone].some(dt=>dt&&dt.code&&![_.BC,_.ADH,_.bell,_.A,_.D].includes(i(dt.code))&&!dt.equipTo)?12:-1:et==="확보하고, 격리하고, 보호하라!"?nt=C.mzone.some(Boolean)||C.szone.some(Boolean)?30:-1:et===l.A&&/보호/.test(h.card.desc??"")&&e.turnPlayer===e.you||et===l.escape?nt=-1:et===l.kiya?nt=C.mzone.some(Boolean)||C.szone.some(Boolean)?20:-1:/펜듈럼 존에 발동/.test(h.card.desc??"")?nt=et===_.BC||d(l.A)&&E.szone.some((_t,dt)=>(dt===0||dt===4)&&_t)?-1:5:/제외|파괴/.test(h.card.desc??"")&&!C.mzone.some(Boolean)&&!C.szone.some(Boolean)?nt=-1:nt=30;else if(h.act==="spsummon"){const _t=!!(h.card.ref.l&g.EXTRA),dt=Object.values(l).includes(et)&&_t,Le=E.mzone.some(It=>{var Xt;return It&&(((Xt=f(It.code))==null?void 0:Xt.types)??[]).some(Ge=>["fusion","synchro","xyz","link","ritual"].includes(Ge))&&((It.atk??0)>=2500||(It.def??0)>=3e3||[T.bug,T.sciMa,_.ADH].includes(i(It.code)))});nt=dt||_t&&Le?-1:40+((B==null?void 0:B.atk)??0)/100}else if(h.act==="summon")nt=((B==null?void 0:B.level)??0)<=4?25+((B==null?void 0:B.atk)??0)/200:-1;else if(h.act==="sset")nt=ft.includes("trap")||ft.includes("quick-play")?8:-1;else if(h.act==="mset")nt=-1;else if(h.act==="repos"){const _t=L(h.card.ref);nt=_t&&_t.pos&P.FACEUP_DEFENSE&&(_t.atk??0)>=2e3?5:-1}return{a:h,s:nt}}).filter(h=>h.s>0).sort((h,B)=>B.s-h.s)[0])==null?void 0:zt.a)??null)}function Oe(u,s){const I=L(u.ref),R=M(I);if(R<=0)return!1;const G=C.mzone.filter(A=>!!A);return s||G.length===0?!0:G.some(A=>kt(R,A))}function kt(u,s){return s.pos&P.FACEDOWN_DEFENSE?u>1600:s.pos&P.FACEUP_DEFENSE?u>(s.def??0):u>(s.atk??0)}function Vt(u,s){const I=u.map((A,N)=>N),R=A=>u[A].ref.c===a;if(/공격 대상|공격할/.test(s)){const A=Math.max(0,...E.mzone.map(N=>M(N)));return I.sort((N,p)=>{const O=L(u[N].ref),U=L(u[p].ref),ct=O&&kt(A,O)?1:0;return(U&&kt(A,U)?1:0)-ct||M(U)-M(O)})}if(/장착/.test(s)){const A=[_.ADH,_.A,_.H,_.D],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(s.includes("소재")){const A=Jt[i(r.lastCode)]??[],N=O=>/융합/.test(s)?u[O].ref.l&g.GRAVE?0:u[O].ref.l&g.HAND?20:40:0,p=O=>{const U=A.indexOf(i(u[O].code));return N(O)+(U>=0?U:50+at(u[O]))};return I.sort((O,U)=>p(O)-p(U))}if(/릴리스/.test(s)&&i(r.lastCode)===_.ADH){const A=[_.ADH,_.bell],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:(u[p].ref.l&g.HAND?100:10)+at(u[p])};return I.sort((p,O)=>N(p)-N(O))}if(/파괴할/.test(s)&&i(r.lastCode)===l.chaduk&&u.every(A=>A.ref.c===a)){const A=!E.szone[0]||!E.szone[4],N=p=>A&&i(u[p].code)===l.chaduk?-1:at(u[p]);return I.sort((p,O)=>N(p)-N(O))}if(i(r.lastCode)===l.chaduk&&u.every(A=>A.ref.l&g.DECK)){const A=S(l.secure)?[l.lab,l.isolate,l.secure]:[l.secure,l.lab,l.isolate],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(/파괴할/.test(s)&&i(r.lastCode)===l.secure){const A=N=>{var U;const p=u[N];if(p.ref.c!==a)return 200;const O=Tt(p.code,p.ref.l,p.ref.s,(U=L(p.ref))==null?void 0:U.level);return O>=0?O:100+at(p)};return I.sort((N,p)=>A(N)-A(p))}if(i(r.lastCode)===l.secure&&u.every(A=>A.ref.l&g.DECK)){const A=tt()?[l.sky,l.rout,l.cat,l.kiya]:[l.kiya,l.rout,l.cat,l.sky],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(i(r.lastCode)===l.lab&&u.every(A=>A.ref.l&g.DECK)){const A=S(l.secure)?[l.escape,l.isolate,l.protect,l.secure]:[l.secure,l.escape,l.isolate,l.protect],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(/파괴할/.test(s)&&i(r.lastCode)===l.sky&&u.every(A=>A.ref.c===a)){const A=N=>{var ct;const p=u[N],O=i(p.code),U=((ct=L(p.ref))==null?void 0:ct.level)??0;return(O===l.chaduk?300:0)+(U>=9?100:0)+at(p)};return I.sort((N,p)=>A(N)-A(p))}if(/파괴할/.test(s)&&i(r.lastCode)===T.rem){const A=N=>i(u[N].code)===T.sky?u[N].ref.l&g.MZONE?0:1:10+at(u[N]);return I.sort((N,p)=>A(N)-A(p))}if(/제외/.test(s)&&i(r.lastCode)===T.sieun&&!u.some(A=>A.ref.c===o)){const A=N=>i(u[N].code)===T.sight?0:10+at(u[N]);return I.sort((N,p)=>A(N)-A(p))}if(/세트할/.test(s)){const A=[T.ribbon,T.revenge,T.bugTrap],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(/패에 넣을/.test(s)){let A=Mr[i(r.lastCode)]??[];i(r.lastCode)===T.sight&&(E.grave.some(X=>i(X.code)===T.rem)||d(T.rem)||S(T.rem))&&(A=[T.chaduk,T.sieun,T.rem]);const N=d(T.sky)||S(T.sky)||E.grave.some(X=>i(X.code)===T.sky)||E.banished.some(X=>i(X.code)===T.sky);i(r.lastCode)===T.sight&&!N&&(A=[T.sky,...A]);const p=E.szone.some(X=>X&&i(X.code)===T.sight)||E.grave.some(X=>i(X.code)===T.sight);i(r.lastCode)===T.sky&&p&&(A=[T.rem,...A.filter(X=>X!==T.sight&&X!==T.rem)]);const O=S(l.sky)||d(l.sky)||E.szone.some(X=>X&&i(X.code)===l.sky);i(r.lastCode)===l.rout&&!O?A=[l.sky,l.cat,...A]:i(r.lastCode)===l.rout&&!d(l.rout)&&!S(l.rout)&&!S(l.cat)&&(A=[l.rout,l.cat,...A]),i(r.lastCode)===_.A&&(A=$()?[_.BC,_.H,_.D]:[_.D,_.H,_.BC]),i(r.lastCode)===_.bell&&S(_.BC)&&(A=[_.D,_.H,_.A]),i(r.lastCode)===_.rout&&(A=x()?[_.cat,_.sky,_.H]:[_.A,_.cat,_.sky]);const U=[...A,...Lr,...Ie()],ct=X=>{const St=U.indexOf(i(u[X].code));return St>=0?St:50};return I.sort((X,St)=>ct(X)-ct(St))}if(/특수 소환할|필드에 놓을/.test(s)){let A=te[i(r.lastCode)]??te.default;if(i(r.lastCode)===T.fuse&&d(T.sciMa)&&(A=[T.bug,T.sciMa]),i(r.lastCode)===_.D||i(r.lastCode)===_.BC){const p=O=>E.grave.some(U=>i(U.code)===O);A=!d(_.A)&&!S(_.A)?[_.A,_.H,_.D]:[_.H,_.D,_.A].sort((O,U)=>Number(p(O))-Number(p(U)))}u.every(p=>p.ref.l&g.REMOVED)&&u.some(p=>{var O,U;return(U=(O=f(p.code))==null?void 0:O.archetypes)==null?void 0:U.includes("DH")})&&(A=[T.chaduk,T.sieun,T.rem,T.cat,T.sky,...A]);const N=p=>{var U;const O=A.indexOf(i(u[p].code));return O>=0?O:50-(((U=f(u[p].code))==null?void 0:U.atk)??0)/1e3};return I.sort((p,O)=>N(p)-N(O))}if(/레벨/.test(s)){const A=i(r.lastCode)===l.sky&&H(l.A)?[l.chaduk,l.kiya]:[],N=p=>{const O=A.indexOf(i(u[p].code));if(O>=0)return O;const U=L(u[p].ref);return U&&(U.level===9||U.rank===9)?10:20};return I.sort((p,O)=>N(p)-N(O))}if(/묘지로 보낼/.test(s)&&u.some(A=>A.ref.l&g.DECK)){const A=[l.rout,l.cat,l.kiya],N=p=>{const O=A.indexOf(i(u[p].code));return O>=0?O:50};return I.sort((p,O)=>N(p)-N(O))}if(i(r.lastCode)===l.isolate&&u.every(A=>A.ref.c!==a)){const A=N=>{const p=$t.indexOf(i(u[N].code));return p>=0?p:50-M(L(u[N].ref))/1e3};return I.sort((N,p)=>A(N)-A(p))}const G=/파괴|제외|릴리스|버릴|되돌릴|묘지로|대상/.test(s);return I.sort((A,N)=>{const p=R(A)?0:1,O=R(N)?0:1;return G&&p!==O?O-p:!R(A)&&!R(N)?M(L(u[N].ref))-M(L(u[A].ref)):G?at(u[A])-at(u[N]):at(u[N])-at(u[A])})}function Ne(u,s,I,R){const G=Vt(u,R),A=/특수 소환할/.test(R)&&u.every(p=>p.ref.c===a&&p.ref.l&(g.GRAVE|g.REMOVED));if(/장착할/.test(R)&&u.every(p=>p.ref.c===a&&p.ref.l&g.GRAVE)){const p=new Set,O=G.filter(ct=>!p.has(i(u[ct].code))&&p.add(i(u[ct].code))),U=G.filter(ct=>!O.includes(ct));return[...O,...U].slice(0,I)}const N=A?I:/파괴할/.test(R)&&u.every(p=>p.ref.c===a)?Math.max(1,s):/공격 대상/.test(R)?1:Math.max(s,1);return G.slice(0,Math.min(Math.max(N,s),I))}function Ie(){const u=I=>S(I)||d(I)||E.szone.some(R=>R&&i(R.code)===I),s=[];return u(l.cat)||s.push(l.cat),u(l.escape)||s.push(l.escape),u(l.sky)||s.push(l.sky),s.push(l.secure,l.escape,l.cat,l.sky,l.kiya,l.lab,l.isolate,l.protect,l.rout),s}}function xr(t,e){const n=e%2===1;switch(t.kind){case"idle":return t.canEnd?{kind:"idle",phase:"end"}:t.canBattle?{kind:"idle",phase:"battle"}:{kind:"idle",i:t.actions[0].i};case"battle":return t.canEnd?{kind:"battle",phase:"end"}:t.canM2?{kind:"battle",phase:"main2"}:{kind:"battle",i:t.actions[0].i};case"chain":return{kind:"chain",i:t.forced?t.options[0].i:null};case"effectyn":return{kind:"effectyn",yes:n};case"yesno":return{kind:"yesno",yes:n};case"option":return{kind:"option",i:t.options[e%t.options.length].i};case"select":return t.cancel&&e>4?{kind:"select",picks:null}:{kind:"select",picks:t.cards.map((r,a)=>a).slice(e%Math.max(1,t.cards.length-t.min+1)).slice(0,Math.max(1,t.min))};case"unselect":return t.canFinish||t.canCancel?{kind:"unselect",i:null}:{kind:"unselect",i:e%Math.max(1,t.select.length)};case"sum":{const r=[];let a=t.must.reduce((o,c)=>o+c.value[0],0);for(let o=0;o<t.cards.length&&a<t.target;o++)r.push(o),a+=t.cards[o].value[0];return{kind:"sum",picks:r}}case"place":return{kind:"place",zones:t.zones.slice(e%Math.max(1,t.zones.length-t.count+1)).slice(0,t.count)};case"position":return{kind:"position",position:t.positions[e%t.positions.length]};case"number":return{kind:"number",i:0}}}function yr(t){return new Map(t.map((e,n)=>[e.id,n]))}const ne=10,Yt=t=>t*4+10,Pr=t=>Yt(t)*2+t+3;function re(t,e,n,r,a){let o=0,c=0,i=0;for(const C of n.mzone){if(!C||(o++,C.pos&ne))continue;const d=r.get(C.code);d!==void 0&&(t[e+d]+=1);const S=Math.min(C.atk??0,8e3)/1e3;c+=S,i=Math.max(i,S)}let f=0;for(let C=0;C<n.szone.length;C++){const d=n.szone[C];if(!d)continue;if(d.pos&ne){f++;continue}const S=r.get(d.code);S!==void 0&&(t[e+a+S]+=1)}for(const C of n.grave){const d=r.get(C.code);d!==void 0&&(t[e+2*a+d]+=1)}for(const C of n.banished){const d=r.get(C.code);d!==void 0&&(t[e+3*a+d]+=1)}const E=e+4*a;t[E]=o,t[E+1]=c,t[E+2]=i,t[E+3]=f,t[E+4]=n.hand.length,t[E+5]=n.deck/10,t[E+6]=n.grave.length/5,t[E+7]=n.banished.length/5,t[E+8]=Math.max(0,n.lp)/1e3,t[E+9]=n.extraCount/5}function Hr(t,e,n,r,a){const o=n.length,c=new Float32Array(Pr(o));re(c,0,t.players[e],r,o),re(c,Yt(o),t.players[1-e],r,o);const i=Yt(o)*2;for(const f of t.players[e].hand){const E=r.get(f.code);E!==void 0&&(c[i+E]+=1)}return c[i+o]=a?1:0,c[i+o+1]=Math.min(t.turn,20)/10,c[i+o+2]=1,c}function kr(t,e){if(e.cards.length!==t.length||e.cards.some((r,a)=>t[a].id!==r))return;const n=yr(t);if(e.trees)return{idx:n,trees:e.trees.map(r=>Float64Array.from(r)),base:e.base??0};if(e.w)return{idx:n,w:Float32Array.from(e.w)}}function br(t,e,n,r){const a=Hr(n,r,e,t.idx,n.turnPlayer===r);return Ur(t,a)}function Ur(t,e){if(t.trees){let r=t.base??0;for(const a of t.trees){let o=0;for(;;){const c=o*5,i=a[c];if(i<0){r+=a[c+4];break}o=e[i]<=a[c+1]?a[c+2]:a[c+3]}}return r}let n=0;for(let r=0;r<e.length;r++)n+=e[r]*t.w[r];return n}const vr=new Set(["스카이블루","라우트","플라워캣","벨"]),Yr=new Set(["스카이블루 • BC","바이오 코어 ADH","확격보 · 스카이블루 BA","버그의 마인","가위의 마인","확격보 · 차몽"]),Bt=t=>({...t,used:new Map(t.used)});function Br(t,e){if(!e)return 1;if(t.pos&10)return 1.2;let n=1+Math.min(t.atk??0,5e3)/1500+((t.def??0)>=3e3?.7:0);return e.types.some(r=>["fusion","synchro","xyz","link","ritual"].includes(r))&&(n+=2),Yr.has(e.name)&&!t.disabled&&(n+=3),e.name==="확격보 · 스카이블루 BA"&&!t.disabled&&(n+=7),n}function ae(t,e,n){var a;let r=0;for(const o of t.mzone)o&&(r+=Br(o,e.get(o.code)));for(let o=0;o<6;o++){const c=t.szone[o];c&&(c.equipTo?r+=2.5:c.pos&10?r+=1.5:r+=.6)}if(n)for(const o of t.hand)r+=vr.has(((a=e.get(o.code))==null?void 0:a.name)??"")?2.2:.6;else r+=t.hand.length*.6;return r}function Vr(t,e,n,r){if(r===e)return 1e3;if(r===1-e)return-1e3;const a=t.players[e],o=t.players[1-e];return ae(a,n,!0)-.9*ae(o,n,!1)+(8e3-o.lp)/1e3-(8e3-a.lp)/2e3}function Ce(t,e){const n=new Fr({core:t.core,cards:t.cards,readScript:t.readScript,decks:t.decks,firstSeat:t.firstSeat,seed:t.seed,setup:t.setup,replay:e.slice()});for(n.setChainMode(0,"when-possible"),n.setChainMode(1,"when-possible"),n.start();n.replayStep(););return n}function Kr(t){let e=t>>>0||1;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296)}function yt(t,e,n,r){const a=[...t.decks[n].main],o=d=>{const S=a.indexOf(d);S>=0&&a.splice(S,1)},c=e.players[n];for(const d of[...c.mzone,...c.szone,...c.grave,...c.banished])d&&d.code&&o(d.code);const i=c.hand.filter(d=>d.code).map(d=>d.code);for(const d of i)o(d);const f=c.hand.length-i.length,E=Kr(r),C=[...i];for(let d=0;d<f&&a.length;d++)C.push(a.splice(Math.floor(E()*a.length),1)[0]);return C}function qr(t,e,n,r,a,o){const c=i=>!(i.ref.l&2)||a.has(i.code);if(t.kind==="chain"){if(!o)return{kind:"chain",i:null};const i=t.options.filter(f=>c(f.card));return i.length?Ot({prompt:{...t,options:i},view:e,cards:n.byId,mem:r}):{kind:"chain",i:null}}if(t.kind==="idle"){const i=t.actions.filter(f=>c(f.card));return Ot({prompt:{...t,actions:i},view:e,cards:n.byId,mem:r})}return Ot({prompt:t,view:e,cards:n.byId,mem:r})}function xt(t,e,n,r,a,o={}){var i;const c=Ce(t,e);try{const f=c.currentPrompt;if(!f||f.player!==n)return-1/0;const E=1-n,C=new Set;o.oppHandTrap&&(c.addHandCard(E,o.oppHandTrap),C.add(o.oppHandTrap));for(const j of o.oppHand??[])c.addHandCard(E,j),C.add(j);const d=c.buildView(n).turn,S=Bt(a);if(ee(S,f,c.buildView(n),r),c.respond(n,r,f.id))return-1/0;const H=Dr("hard");let L=-1,M=0;for(let j=0;j<900&&!c.ended;j++){const $=c.currentPrompt;if(!$)break;const x=c.buildView($.player);if(x.turn!==d&&!(o.throughOppTurn&&x.turn===d+1)||(M=$.id===L?M+1:0,L=$.id,M>12))break;let b;$.player===n&&$.kind==="idle"&&!$.retry&&(o.nestedIdle??0)>0?(o={...o,nestedIdle:o.nestedIdle-1},b=pe(t,c,n,S,o.nestedOpts??{}),ee(S,$,x,b)):b=$.player===n?Ot({prompt:$,view:x,cards:t.byId,mem:S}):qr($,x,t,H,C,!!o.oppActs),c.respond($.player,b,$.id)}const Y=c.ended?((i=c.duelResult)==null?void 0:i.winner)??null:void 0;return t.learned&&Y==null?br(t.learned,t.cards,c.buildView(n),n):Vr(c.buildView(n),n,t.byId,Y)}finally{c.destroy()}}function pe(t,e,n,r,a={}){var $;const o=e.currentPrompt,c=e.buildView(n),i=Ot({prompt:o,view:c,cards:t.byId,mem:Bt(r)});if(!o||o.kind!=="idle"||o.player!==n)return i;const f=e.responses,E=[i],C=x=>{if(x.kind!=="idle")return"x";if("phase"in x)return`phase:${x.phase}`;const b=x.i,J=o.actions.find(tt=>tt.i===b);return`${J.act}:${J.card.code}:${J.card.desc??""}:${J.card.ref.l}`},d=new Set([C(i)]),S=x=>{const b=C(x);d.has(b)||(d.add(b),E.push(x))};o.canBattle&&c.turn>1?S({kind:"idle",phase:"battle"}):o.canEnd&&S({kind:"idle",phase:"end"});for(const x of o.actions)x.act==="repos"||x.act==="mset"||S({kind:"idle",i:x.i});const H=a.maxCandidates??12;if(E.length===1)return i;const L=x=>x>1&&a.deadline!==void 0&&performance.now()>a.deadline,M=[];for(let x=0;x<E.length&&x<H&&!L(x);x++){let b;try{b=xt(t,f,n,E[x],r,{oppActs:!!a.assumeHandTraps})}catch{b=-1/0}x===0&&(b+="phase"in E[0]?(a.prior??2)*.15:a.prior??2),M.push({a:E[x],s:b,k:x})}if(a.refineTop){const x=[...M].filter(b=>b.s>-1/0).sort((b,J)=>J.s-b.s).slice(0,a.refineTop);!x.some(b=>b.k===0)&&M[0]&&x.push(M[0]);for(const b of x){if(a.deadline!==void 0&&performance.now()>a.deadline)break;if(!(b.a.kind==="idle"&&"phase"in b.a))try{const J=xt(t,f,n,b.a,r,{oppActs:!1,nestedIdle:1,nestedOpts:{maxCandidates:a.refineWidth??8,prior:a.prior,deadline:a.deadline}});b.s=Math.max(b.s,J+(b.k===0?a.prior??2:0))}catch{}}}if(a.assumeHandTraps){const x=1-n,b=[yt(t,c,x,o.id*7919+1),yt(t,c,x,o.id*104729+3)],J=[...M].sort((tt,Tt)=>Tt.s-tt.s).slice(0,3);!J.some(tt=>tt.k===0)&&M[0]&&J.push(M[0]);for(const tt of J){let Tt=0,it=0;for(const at of b){if(a.deadline!==void 0&&performance.now()>a.deadline&&it>0)break;try{Tt+=xt(t,f,n,tt.a,r,{oppActs:!0,oppHand:at,throughOppTurn:!0}),it++}catch{}}const Ft=a.htWeight??.7;it&&(tt.s=(1-Ft)*tt.s+Ft*(Tt/it)+(tt.k===0?a.prior??2:0))}for(const tt of M)J.includes(tt)||(tt.s=-1/0)}let Y=i,j=-1/0;for(const x of M){if(a.debug){const b=x.a,J=b.kind==="idle"&&"i"in b?o.actions.find(tt=>tt.i===b.i):null;a.debug(J?`${J.act} ${($=t.byId.get(J.card.code))==null?void 0:$.name} ${J.card.desc??""}`:JSON.stringify(b),x.s,x.k===0)}x.s>j&&(j=x.s,Y=x.a)}return Y}function Zr(t,e,n,r,a={}){const o=e.currentPrompt,c=e.buildView(n),i=Ot({prompt:o,view:c,cards:t.byId,mem:Bt(r)});if(!o||o.kind!=="chain"||o.player!==n||!o.options.length)return i;const f=[i],E=new Set([i.kind==="chain"?String(i.i):"x"]),C=Y=>`${Y.card.code}:${Y.card.desc??""}:${Y.card.ref.l}`,d=new Set;if(i.kind==="chain"&&i.i!=null){const Y=o.options.find(j=>j.i===i.i);Y&&d.add(C(Y))}!E.has("null")&&!o.forced&&(f.push({kind:"chain",i:null}),E.add("null"));for(const Y of o.options)d.has(C(Y))||(d.add(C(Y)),f.push({kind:"chain",i:Y.i}));if(f.length===1)return i;const S=1-n,H=[yt(t,c,S,o.id*7919+1),yt(t,c,S,o.id*104729+3)];let L=i,M=-1/0;for(let Y=0;Y<f.length&&Y<(a.maxCandidates??8)&&!(Y>1&&a.deadline!==void 0&&performance.now()>a.deadline);Y++){let j=0;try{for(const $ of H)j+=xt(t,e.responses,n,f[Y],r,{oppActs:!0,oppHand:$})/H.length}catch{j=-1/0}Y===0&&(j+=(a.prior??2)*.15),a.debug&&a.debug(JSON.stringify(f[Y]),j,Y===0),j>M&&(M=j,L=f[Y])}return L}var wr=""+new URL("ocgcore.sync-C9d-JsuY.wasm",import.meta.url).href,zr=[{id:100101,name:"스카이블루 • BS",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["monster","effect"],level:2,rank:null,link:null,atk:0,def:0,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②③ 효과는 각각 1턴에 1번만 사용할 수 있다.
① 이 카드가 일반 소환 / 특수 소환에 성공했을 경우 발동할 수 있다. 덱에서 "BS(바이오 소사이어티)" 카드 1장을 패에 넣는다.
② 자신의 메인 페이즈에 패 1장을 버리고 발동할 수 있다. 덱에서 "BS(바이오 소사이어티)" 의식 몬스터 1장을 패에 넣는다.
③ 이 카드가 필드에서 묘지로 보내졌을 경우, 자신의 묘지의 "BS(바이오 소사이어티)" 몬스터 1장을 대상으로 발동할 수 있다. 그 몬스터를 수비 표시로 특수 소환한다. 이 효과로 특수 소환한 몬스터는 엔드 페이즈에 파괴된다.`},effectLabels:["① BS 카드 서치","② 패 1장 버리고 BS 의식 몬스터 서치","③ 묘지의 BS 몬스터 소생"],script:"lua/c100101.lua",imagePath:null},{id:100102,name:"플라워캣 • BS",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["monster","effect","pendulum"],level:2,rank:null,link:null,atk:1e3,def:1e3,pendulumScale:0,linkMarkers:null,materials:null,texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번밖에 발동할 수 없다.
① 자신의 메인 페이즈에 발동할 수 있다. 펜듈럼 존의 이 카드를 파괴하고, 덱에서 "코어" 카드 1장을 패에 넣는다.`,monster:`이 카드명의 ①② 효과는 각각 1턴에 1번만 사용할 수 있다.
① 이 카드가 일반 소환 / 특수 소환에 성공했을 경우 발동할 수 있다. 패에서 "BS(바이오 소사이어티)" 몬스터 1장을 특수 소환한다.
② 이 카드가 필드에서 파괴되었을 경우 발동할 수 있다. 덱에서 "BS(바이오 소사이어티)" 마법 카드 1장을 패에 넣는다.`},effectLabels:['펜듈럼: 이 카드를 파괴하고 "코어" 카드 서치',"① 패에서 BS 몬스터 특수 소환","② BS 마법 카드 서치"],script:"lua/c100102.lua",imagePath:null},{id:100103,name:"BS 라우트",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["monster","effect"],level:2,rank:null,link:null,atk:1400,def:1400,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①② 효과는 각각 1턴에 1번만 사용할 수 있다.
① 자신 필드에 몬스터가 존재하지 않거나, "BS(바이오 소사이어티)" 몬스터만 존재할 경우, 이 카드는 패에서 특수 소환할 수 있다.
② 자신의 메인 페이즈에 발동할 수 있다. 덱에서 원래 공격력과 원래 수비력이 같은 몬스터 1장을 패에 넣고, 패 1장을 제외한다.`},effectLabels:["① 패에서 특수 소환","② 원래 공격력=수비력 몬스터 서치"],script:"lua/c100103.lua",imagePath:null},{id:100104,name:"스카이블루 • BC",theme:"BS",archetypes:["BS","CORE"],setcodes:[2897,2898],treatedAsNote:null,types:["monster","effect","ritual","pendulum"],level:12,rank:null,link:null,atk:4e3,def:4e3,pendulumScale:0,linkMarkers:null,materials:null,texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번만 사용할 수 있다.
① 자신의 메인 페이즈에 발동할 수 있다. 펜듈럼 존의 이 카드를 패로 되돌리고, 덱 또는 묘지에서 "코어" 몬스터 1장을 특수 소환한다. 이 효과로 특수 소환한 몬스터의 효과는 무효화된다.`,monster:`이 카드는 "BS(바이오 소사이어티)" 카드로도 취급한다. "바이오 코어 ADH"의 효과로 의식 소환한다. 의식 소환으로밖에 특수 소환할 수 없다.
① 이 카드는 상대가 발동한 효과를 받지 않으며, 상대가 발동한 효과로는 릴리스할 수 없다.
② 이 카드가 의식 소환에 성공했을 경우 발동할 수 있다. 자신의 묘지에서 "코어" 몬스터를 3장까지 고르고, 장착 마법 카드 취급으로 이 카드에 장착한다.
③ 이 카드명의 ③의 효과는 1턴에 2번까지 사용할 수 있다. 상대가 효과를 발동했을 때 발동할 수 있다. 그 발동을 무효로 한다. 그 후, 그 효과를 발동한 몬스터가 필드에 앞면 표시로 존재할 경우, 그 몬스터를 장착 마법 카드 취급으로 이 카드에 장착하고, 카드명을 "바이오 코어 A"로 취급한다. 이 카드가 필드를 벗어났을 경우, 그 장착된 카드는 묘지로 보낸다.`},effectLabels:['펜듈럼: 패로 되돌리고 덱·묘지의 "코어" 몬스터 특수 소환','② 묘지의 "코어" 몬스터 장착',"③ 발동 무효, 그 몬스터 장착"],script:"lua/c100104.lua",imagePath:null},{id:100105,name:"BS 벨",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["monster","effect","synchro"],level:4,rank:null,link:null,atk:1800,def:1800,pendulumScale:null,linkMarkers:null,materials:"튜너 + 튜너 이외의 몬스터 1장 이상",texts:{pendulum:null,monster:`이 카드명의 ①② 효과는 각각 1턴에 1번만 사용할 수 있다.
① 이 카드가 싱크로 소환에 성공했을 경우 발동할 수 있다. 덱에서 "BS(바이오 소사이어티)" 몬스터 또는 "코어" 몬스터 1장을 패에 넣는다.
② 이 카드가 의식 소환의 소재로 묘지로 보내졌을 경우 발동할 수 있다. 묘지의 이 카드를 수비 표시로 특수 소환한다.
③ 이 카드가 필드에 존재하는 한, 자신 필드의 "BS(바이오 소사이어티)" 카드는 효과로 파괴되지 않는다.`},effectLabels:['① BS 또는 "코어" 몬스터 서치',"② 묘지에서 특수 소환"],script:"lua/c100105.lua",imagePath:null},{id:100106,name:"바이오 코어 ADH",theme:"BS",archetypes:["CORE"],setcodes:[2898],treatedAsNote:null,types:["monster","effect","fusion"],level:8,rank:null,link:null,atk:2e3,def:3e3,pendulumScale:null,linkMarkers:null,materials:'카드명이 다른 "코어" 몬스터 × 3',texts:{pendulum:null,monster:`이 카드는 융합 소환 및 이하의 방법으로만 특수 소환할 수 있다.
● 자신 필드의 상기의 카드를 묘지로 보냈을 경우, 엑스트라 덱에서 특수 소환할 수 있다. 이 방법으로 특수 소환은 1턴에 1번밖에 할 수 없다.
이 카드명의 ①②④ 효과는 각각 1턴에 1번만 사용할 수 있다.
① 레벨의 합계가 12 이상이 되도록 이 카드를 포함한 자신의 패 / 필드의 몬스터를 릴리스하고 발동할 수 있다. 패에서 "스카이블루 • BC(바이오코어)"를 의식 소환한다.
② 자신의 메인 페이즈에 묘지의 이 카드를 제외하고 발동할 수 있다. 필드의 의식 몬스터 1장에 자신의 묘지에서 "코어" 몬스터를 3장까지 골라, 장착 마법 카드 취급으로 장착한다.
③ 이 카드가 몬스터 존에 존재하는 한, 이 카드의 효과로 장착된 몬스터에 따라 다음 효과를 적용한다.
-"바이오 코어 A": 장착 몬스터의 공격력은 1000 올린다.
-"바이오 코어 D": 장착 몬스터의 수비력은 1000 올린다.
-"바이오 코어 H": 장착 몬스터는 상대 필드의 다른 카드가 발동한 효과를 받지 않는다.
④ 자신 / 상대 턴에 발동할 수 있다. 장착되어 있는 이 카드를 특수 소환하고, 상대 필드의 카드 1장을 골라 파괴한다.`},effectLabels:['필드의 "코어" 3장을 묘지로 보내고 특수 소환',"① 릴리스하고 스카이블루 • BC 의식 소환",'② 묘지의 "코어" 몬스터 장착',"④ 특수 소환, 상대 카드 1장 파괴"],script:"lua/c100106.lua",imagePath:null},{id:100107,name:"바이오 코어 A",theme:"BS",archetypes:["CORE"],setcodes:[2898],treatedAsNote:null,types:["monster","effect","tuner"],level:2,rank:null,link:null,atk:1e3,def:1e3,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②③④ 효과는 각각 1턴에 1번만 사용할 수 있다.
① 자신 필드에 다른 "코어" 몬스터가 존재하지 않을 경우, 이 카드는 패에서 특수 소환할 수 있다.
② 이 카드가 일반 소환 / 특수 소환에 성공했을 경우 발동할 수 있다. 덱에서 "코어" 또는 "BS(바이오 소사이어티)" 몬스터 1장을 패에 넣는다.
③ 이 카드가 싱크로 소재로 묘지로 보내졌을 경우 발동할 수 있다. 자신의 묘지에서 카드명이 다른 "코어" 몬스터를 3장까지 고르고 수비 표시로 특수 소환한다. 이 효과로 특수 소환한 몬스터는 효과가 무효화되며, 싱크로 / 엑시즈 / 링크 / 어드밴스 소환의 소재로 할 수 없다.
④ 자신 / 상대 턴에 발동할 수 있다. 장착되어 있는 이 카드를 특수 소환하고, 상대 필드의 몬스터 1장의 공격력을 0으로 한다.`},effectLabels:["① 패에서 특수 소환",'② "코어" 또는 BS 몬스터 서치','③ 묘지의 "코어" 몬스터 소생',"④ 특수 소환, 상대 몬스터 공격력 0","효과 무효, 소재로 할 수 없음"],script:"lua/c100107.lua",imagePath:null},{id:100108,name:"바이오 코어 D",theme:"BS",archetypes:["CORE"],setcodes:[2898],treatedAsNote:null,types:["monster","effect"],level:2,rank:null,link:null,atk:0,def:2e3,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ②③ 효과는 각각 1턴에 1번만 사용할 수 있다.
① 이 카드가 필드에 존재하는 한, 자신 필드의 몬스터의 수비력은 1000 올리고, 상대 필드의 몬스터의 수비력은 1000 내린다.
② 자신의 메인 페이즈에 이 카드를 릴리스하고 발동할 수 있다. 덱에서 "코어" 몬스터 1장을 특수 소환한다. 이 효과로 특수 소환한 몬스터가 수비 표시 몬스터를 공격했을 경우, 그 몬스터의 수비력을 공격력이 넘은 수치만큼 전투 데미지를 준다.
③ 자신 / 상대 턴에 발동할 수 있다. 장착되어 있는 이 카드를 특수 소환하고, 상대 필드의 몬스터 1장의 수비력을 0으로 한다.`},effectLabels:['② 릴리스하고 "코어" 몬스터 특수 소환',"③ 특수 소환, 상대 몬스터 수비력 0","관통 데미지"],script:"lua/c100108.lua",imagePath:null},{id:100109,name:"바이오 코어 H",theme:"BS",archetypes:["CORE"],setcodes:[2898],treatedAsNote:null,types:["monster","effect"],level:2,rank:null,link:null,atk:0,def:0,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ② 효과는 1턴에 1번만 사용할 수 있다.
① 이 카드가 일반 소환 / 특수 소환에 성공했을 경우 발동할 수 있다. 자신의 LP를 500 회복한다.
② 자신 / 상대 턴에 발동할 수 있다. 장착되어 있는 이 카드를 특수 소환하고, 상대 필드의 앞면 표시 카드 중 자신 필드의 "코어" 몬스터의 수까지 고른다. 그 카드들의 효과를 턴 종료시까지 무효로 한다.`},effectLabels:["① LP 500 회복","② 특수 소환, 상대 카드 효과 무효"],script:"lua/c100109.lua",imagePath:null},{id:100110,name:"BS 플래닝",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["spell","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`① 자신 필드의 카드 1장을 파괴하고 발동할 수 있다. 자신은 1장 드로우한다.
② 이 카드명의 ②의 효과는 1턴에 1번밖에 사용할 수 없다. 묘지의 이 카드를 제외하고 발동할 수 있다. 덱에서 "BS 플래닝" 1장을 패에 넣는다.`},effectLabels:["① 1장 드로우",'② "BS 플래닝" 서치'],script:"lua/c100110.lua",imagePath:null},{id:100111,name:"BS 익스플로젼",theme:"BS",archetypes:["BS"],setcodes:[2897],treatedAsNote:null,types:["trap","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:'① 자신의 덱에서 "BS(바이오 소사이어티)" 카드 1장을 묘지로 보내고 발동할 수 있다. 자신과 상대의 LP 차이만큼 상대에게 효과 데미지를 준다.'},effectLabels:["① LP 차이만큼 데미지"],script:"lua/c100111.lua",imagePath:null},{id:100201,name:"스카이블루 · DH",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect"],level:4,rank:null,link:null,atk:1750,def:450,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 일반 소환 / 특수 소환에 성공했을 경우에 발동할 수 있다. 덱에서 "DH(데먼헌터스)" 카드 1장을 패에 넣고, 자신의 패에서 카드 1장을 덱으로 되돌린다. 이 효과의 발동 후, 턴 종료시까지 자신은 "DH(데먼헌터스)" 몬스터밖에 특수 소환할 수 없다.
②: 이 카드가 패 또는 필드에서 파괴되었을 경우에 발동할 수 있다. 덱 또는 묘지에서 "플라워캣 · DH" 1장을 패에 넣을 수 있다.`},effectLabels:["① DH 카드 서치, 패 1장 덱으로",'② "플라워캣 · DH" 패에 넣기',"턴 종료시까지 DH 몬스터만 특수 소환 가능"],script:"lua/c100201.lua",imagePath:null},{id:100202,name:"플라워캣 · DH",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect"],level:3,rank:null,link:null,atk:1100,def:1100,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 자신의 메인 페이즈에 발동할 수 있다. 필드 또는 묘지에 "스카이블루 · DH"가 존재할 경우, 이 카드를 패에서 수비 표시로 특수 소환한다. 그 후, 이하의 효과 중 1개를 선택하여 적용할 수 있다.

상대 필드의 카드 1장을 고르고 파괴한다.
덱 또는 묘지에서 "DH(데먼헌터스)" 마법 / 함정 카드 1장을 자신 필드에 세트한다.
②: 이 카드가 몬스터 존에 존재하는 한, 자신 필드의 "DH(데먼헌터스)" 몬스터는 전투로는 파괴되지 않는다.`},effectLabels:["① 패에서 특수 소환","상대 카드 1장 파괴","DH 마법/함정 세트","추가 효과를 적용하시겠습니까?"],script:"lua/c100202.lua",imagePath:"cards/100202.webp"},{id:100203,name:"레밍턴 · DH",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect"],level:6,rank:null,link:null,atk:2500,def:1700,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①의 효과는 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 패에 존재할 경우, 자신의 메인 페이즈에 발동할 수 있다. 자신의 패 또는 필드의 이 카드 이외의 카드 1장을 파괴하고, 이 카드를 특수 소환한다.
②: 이 카드가 몬스터 존에 존재하는 한, 자신 필드의 "DH(데먼헌터스)" 몬스터의 공격력 / 수비력은 필드의 "DH(데먼헌터스)" 몬스터의 수 × 200 올린다.`},effectLabels:["① 카드 1장 파괴하고 특수 소환"],script:"lua/c100203.lua",imagePath:null},{id:100204,name:"DH 차덕",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect"],level:1,rank:null,link:null,atk:0,def:1400,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ②의 효과는 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 몬스터 존에 존재하는 한, 상대는 자신 필드의 "DH(데먼헌터스)" 몬스터를 효과의 대상으로 할 수 없다.
②: 이 카드가 드로우 이외의 방법으로 패에 넣어졌을 경우에 발동할 수 있다. 덱 또는 묘지에서 "마인화"라는 카드명이 쓰여 있는 카드 1장을 패에 넣는다.`},effectLabels:['② "마인화"가 쓰인 카드 패에 넣기'],script:"lua/c100204.lua",imagePath:null},{id:100205,name:"DH 시은",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect"],level:4,rank:null,link:null,atk:1400,def:1200,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 자신의 메인 페이즈에 이 카드를 릴리스하고 발동할 수 있다. 필드의 카드 1장을 대상으로 하고 제외한다.
②: 이 카드가 릴리스되었을 경우에 발동할 수 있다. 덱 또는 묘지에서 "마인화" 카드 1장을 패에 넣는다.`},effectLabels:["① 릴리스하고 필드의 카드 1장 제외",'② "마인화" 패에 넣기'],script:"lua/c100205.lua",imagePath:null},{id:100206,name:"DH D 고양이",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect","link"],level:null,rank:null,link:2,atk:0,def:null,pendulumScale:null,linkMarkers:[2,8],materials:'소재: "DH(데먼헌터스)" 몬스터 2장',texts:{pendulum:null,monster:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 링크 소환에 성공했을 경우에 발동할 수 있다. 이 턴, 자신은 통상 소환 외에도 1번만, 자신의 메인 페이즈에 "DH(데먼헌터스)" 몬스터 1장을 일반 소환할 수 있다.
②: 이 카드가 융합 소재로서 제외되었을 경우에 발동할 수 있다. 이 카드 이외의 자신의 제외 상태인 몬스터 1장을 수비 표시로 특수 소환한다.
③: 자신 필드에 "DH(데먼헌터스)" 몬스터가 존재하는 한, 상대 몬스터는 자신 필드의 공격력이 가장 높은 몬스터밖에 공격 대상으로 선택할 수 없으며, 상대 몬스터는 가능한 한 공격해야 한다.`},effectLabels:["① 추가로 DH 몬스터 일반 소환","② 제외된 몬스터 특수 소환","DH 몬스터 1장 추가 일반 소환"],script:"lua/c100206.lua",imagePath:null},{id:100207,name:"DH D 가위",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["monster","effect","link"],level:null,rank:null,link:3,atk:2300,def:null,pendulumScale:null,linkMarkers:[2,7,9],materials:'소재: "DH(데먼헌터스)" 몬스터를 포함하는 몬스터 2장 이상',texts:{pendulum:null,monster:`이 카드명의 ①②③의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 링크 소환에 성공했을 경우에 발동할 수 있다. 패 또는 덱에서 "DH(데먼헌터스)" 몬스터 1장을 이 카드의 링크 마커 앞의 메인 몬스터 존에 수비 표시로 특수 소환한다. 이 효과로 특수 소환한 몬스터의 원래 카드명이 "DH 시은"일 경우, 추가로 자신은 1장 드로우한다.
②: 상대 몬스터의 공격 선언시에 발동할 수 있다. 자신 필드의 "DH(데먼헌터스)" 몬스터 1장을 파괴하고, 그 공격을 무효로 한다. 그 후, 상대 필드의 카드 1장을 대상으로 하고 파괴할 수 있다.
③: 이 카드가 상대에 의해 파괴되었을 경우에 발동할 수 있다. 자신의 묘지 또는 제외 상태인 링크 2 이하의 링크 몬스터 1장을 특수 소환한다.`},effectLabels:["① DH 몬스터 특수 소환","② DH 몬스터 파괴하고 공격 무효","③ 링크 2 이하 링크 몬스터 특수 소환","상대 카드 1장 파괴"],script:"lua/c100207.lua",imagePath:null},{id:100208,name:"DH 시선",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["spell","continuous"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 카드는 1턴에 1장밖에 발동할 수 없다.
이 카드명의 ②③④의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드의 발동시의 효과 처리로서, 덱에서 "DH(데먼헌터스)" 몬스터 1장을 패에 넣을 수 있다.
②: 상대의 패가 존재할 경우, 자신의 메인 페이즈에 발동할 수 있다. 상대의 패를 무작위로 1장 확인한다. 그 후, 확인한 카드의 종류에 따라 이하의 효과를 적용한다.
-몬스터: 자신은 1장 드로우한다.
-마법: 자신 필드의 몬스터 1장의 공격력을 300 올린다.
-함정: 덱에서 "DH(데먼헌터스)" 함정 카드 1장을 자신 필드에 세트한다.
③: 상대 메인 페이즈에 자신 필드의 링크 몬스터 이외의 "DH(데먼헌터스)" 몬스터 1장을 대상으로 하고 발동할 수 있다. 그 몬스터의 수비력을 1000 올리고 수비 표시로 한다. 그 후, 이 카드를 파괴한다.
④: 이 카드가 제외되었을 경우에 발동할 수 있다. 덱에서 "DH(데먼헌터스)" 몬스터 1장을 패에 넣을 수 있다.`},effectLabels:["① DH 몬스터 서치","② 상대 패 무작위 확인","③ DH 몬스터 수비력 +1000, 수비 표시","④ DH 몬스터 서치","공격력 +300"],script:"lua/c100208.lua",imagePath:null},{id:100209,name:"DH 버그",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["trap","counter"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`①: 몬스터의 효과가 발동했을 때, 이하의 효과 중 1개를 선택하여 발동할 수 있다.
-그 효과를 발동한 카드를 제외한다.
-그 효과를 무효로 하고, 그 카드를 파괴한다.
②: 이 카드가 제외되었을 경우에 발동할 수 있다. 덱에서 "DH(데먼헌터스)" 몬스터 1장을 패에 넣을 수 있다.`},effectLabels:["① 몬스터 효과에 대응","그 카드를 제외","효과 무효, 그 카드 파괴","② DH 몬스터 서치"],script:"lua/c100209.lua",imagePath:null},{id:100210,name:"마인화",theme:"DH",archetypes:[],setcodes:[],treatedAsNote:null,types:["spell","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 카드는 1턴에 2장까지밖에 발동할 수 없다.
①: 자신의 패 / 필드 / 묘지에서 몬스터를 융합 소재로 하고, "DH(데먼헌터스)" 융합 몬스터 1장을 엑스트라 덱에서 융합 소환한다. 융합 소재로 한 몬스터는 제외한다.`},effectLabels:["① DH 융합 몬스터 융합 소환"],script:"lua/c100210.lua",imagePath:null},{id:100211,name:"DH 리벤지",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["spell","quick-play"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 카드는 1턴에 1장밖에 발동할 수 없다.
①: 자신 필드에 "DH(데먼헌터스)" 몬스터가 존재할 경우, 이하의 효과 중 1개를 선택하여 발동할 수 있다.
-상대 필드의 앞면 표시 카드 1장의 효과를 턴 종료시까지 무효로 한다.
-자신의 묘지에서 "DH(데먼헌터스)" 몬스터 1장을 패에 넣는다.`},effectLabels:["① 발동","상대 앞면 카드 1장 효과 무효","묘지의 DH 몬스터 패에 넣기"],script:"lua/c100211.lua",imagePath:null},{id:100212,name:"DH 리본",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:null,types:["spell","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
①: 패를 1장 버리고 발동할 수 있다. 자신의 묘지에서 "DH(데먼헌터스)" 몬스터 1장을 수비 표시로 특수 소환한다.`},effectLabels:["① 패 1장 버리고 묘지의 DH 몬스터 특수 소환"],script:"lua/c100212.lua",imagePath:null},{id:100213,name:"버그의 마인",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:'이 카드는 "DH(데먼헌터스)" 카드로도 취급한다.',types:["monster","effect","fusion"],level:10,rank:null,link:null,atk:0,def:3200,pendulumScale:null,linkMarkers:null,materials:'융합 소재: "DH 차덕" + 카드명이 다른 "DH(데먼헌터스)" 몬스터 2장',texts:{pendulum:null,monster:`이 카드명의 ②④의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 몬스터 존에 존재하는 한, 자신 필드의 "DH(데먼헌터스)" 카드의 효과는 무효화되지 않는다.
②: 자신 또는 상대 메인 페이즈에 발동할 수 있다. 덱에서 "DH(데먼헌터스)" 몬스터 1장을 특수 소환한다. 그 후, 필드의 카드 1장의 효과를 무효로 할 수 있다.
③: 이 카드는 효과로는 파괴되지 않는다.
④: 상대가 마법 / 함정 카드의 효과를 발동했을 때 발동할 수 있다. 그 발동을 무효로 하고 제외한다.`},effectLabels:["② 덱에서 DH 몬스터 특수 소환","④ 마법/함정 발동 무효, 제외","필드의 카드 1장 효과 무효"],script:"lua/c100213.lua",imagePath:null},{id:100214,name:"가위의 마인",theme:"DH",archetypes:["DH"],setcodes:[3393],treatedAsNote:'이 카드는 "DH(데먼헌터스)" 카드로도 취급한다.',types:["monster","effect","fusion"],level:8,rank:null,link:null,atk:3e3,def:2e3,pendulumScale:null,linkMarkers:null,materials:'융합 소재: "DH 시은" + "DH D 가위"',texts:{pendulum:null,monster:`이 카드명의 ①②④의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
①: 이 카드가 융합 소환에 성공했을 경우에 발동할 수 있다. 자신의 묘지 / 제외 상태인 "DH(데먼헌터스)" 몬스터를 2장까지 자신 필드에 특수 소환한다.
②: 자신의 메인 페이즈에 발동할 수 있다. 필드의 카드 1장을 대상으로 하고 제외한다.
③: 서로의 제외 상태인 카드(뒷면 표시 포함)의 수 × 200만큼, 자신 필드의 "DH(데먼헌터스)" 몬스터의 공격력을 올린다.
④: 상대가 몬스터 / 마법 카드의 효과를 발동했을 때 발동할 수 있다. 그 발동을 무효로 하고 파괴한다.`},effectLabels:["① DH 몬스터 2장까지 특수 소환","② 필드의 카드 1장 제외","④ 몬스터/마법 발동 무효, 파괴"],script:"lua/c100214.lua",imagePath:null},{id:100301,name:"스카이블루 · 확격보",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","tuner","pendulum"],level:3,rank:null,link:null,atk:1e3,def:800,pendulumScale:0,linkMarkers:null,materials:null,texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번만 사용할 수 있다.
① 자신 메인 페이즈에 발동할 수 있다. 이 카드를 수비 표시로 특수 소환한다. 그 후, 덱에서 "확격보" 카드 1장을 묘지로 보낸다.`,monster:`이 카드명의 ①②의 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 메인 페이즈에 발동할 수 있다. 자신 묘지의 "확격보" 몬스터 1장을 특수 소환한다. 이 효과로 특수 소환되는 몬스터의 효과는 무효화되고, 이 턴의 엔드 페이즈에 파괴된다.
② 자신 메인 페이즈에 이 카드 이외의 자신 필드의 몬스터를 1장 또는 2장 파괴하고 발동할 수 있다. 덱에서 "확격보" 몬스터를 파괴한 수만큼 특수 소환한다. 그 후, 이 카드의 레벨을 자신 필드의 "확격보" 몬스터 1장의 원래 레벨만큼 올리거나, 자신 필드의 "확격보" 몬스터 1장의 레벨을 9로 한다.
③ 이 카드는 자신의 엔드 페이즈에 뒷면 표시로 제외된다.
④ 이 카드가 필드에서 묘지로 보내질 경우, 엑스트라 덱 앞면 표시로 보내지 않고 묘지로 보낸다.`},effectLabels:['펜듈럼: 특수 소환하고 "확격보" 카드 묘지로','① 묘지의 "확격보" 몬스터 특수 소환','② 자신 몬스터를 파괴하고 "확격보" 몬스터 특수 소환',"이 카드의 레벨을 올린다",'"확격보" 몬스터 1장의 레벨을 9로',"엔드 페이즈에 뒷면 표시로 제외"],script:"lua/c100301.lua",imagePath:null},{id:100302,name:"플라워캣 · 확격보",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","pendulum"],level:3,rank:null,link:null,atk:2200,def:0,pendulumScale:6,linkMarkers:null,materials:null,texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 메인 페이즈에 발동할 수 있다. 이 카드를 파괴하고 덱에서 "확격보" 펜듈럼 몬스터 1장을 패에 넣거나, 엑스트라 덱에 앞면 표시로 둔다.`,monster:`이 카드명의 ①②③의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 필드 또는 묘지에 "확격보" 몬스터가 존재할 경우, 이 카드를 패에서 수비 표시로 특수 소환할 수 있다.
② 이 카드가 싱크로 소재로서 묘지로 보내졌을 경우에 발동할 수 있다. 자신 묘지의 이 카드 이외의 레벨을 가진 "확격보" 몬스터 1장을 특수 소환한다. 이 효과로 특수 소환된 몬스터의 공격력은 원래 공격력의 2배가 되고, 레벨을 9로 한다. 이 효과로 특수 소환한 몬스터는 엔드 페이즈에 제외된다.
③ 엑시즈 소재인 이 카드가 엑시즈 몬스터의 효과를 발동하기 위해 제거되었을 경우에 발동할 수 있다. 덱에서 "확격보" 마법 / 함정 카드 1장을 패에 넣는다.
④ 이 카드가 필드에서 묘지로 보내질 경우, 엑스트라 덱 앞면 표시로 보내지 않고 묘지로 보낸다.`},effectLabels:['펜듈럼: 파괴하고 "확격보" 펜듈럼 몬스터 가져오기',"① 패에서 수비 표시로 특수 소환",'② 묘지의 "확격보" 몬스터 특수 소환 (레벨 9)','③ "확격보" 마법/함정 서치',"패에 넣는다","엑스트라 덱에 앞면 표시로 둔다"],script:"lua/c100302.lua",imagePath:null},{id:100303,name:"확격보 라우트",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect"],level:1,rank:null,link:null,atk:600,def:1400,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②③의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 이 카드가 묘지로 보내졌을 때 발동할 수 있다. 덱에서 "확격보" 카드 1장을 패에 넣는다.
② 이 카드를 일반 소환했을 때 발동할 수 있다. 덱에서 "확격보" 펜듈럼 몬스터 1장을 패에 넣는다.
③ 상대가 이 카드보다 레벨이 높은 몬스터의 효과를 발동했을 때, 자신 또는 상대 턴에 필드의 이 카드를 덱으로 되돌리고 발동할 수 있다. 그 발동을 무효로 한다.`},effectLabels:['① "확격보" 카드 서치','② "확격보" 펜듈럼 몬스터 서치',"③ 덱으로 되돌리고 발동 무효"],script:"lua/c100303.lua",imagePath:null},{id:100304,name:"확격보 끼야",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect"],level:5,rank:null,link:null,atk:2e3,def:1400,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 자신 묘지에 "확격보" 몬스터가 2장 이상 존재할 경우, 이 카드를 패에서 특수 소환할 수 있다. 이 효과로 특수 소환된 이 카드는 엔드 페이즈에 패로 되돌린다.
② 자신 메인 페이즈에 발동할 수 있다. 자신 필드의 카드 1장을 파괴하고, 덱에서 "확격보" 마법 / 함정 카드 1장을 자신 필드에 세트한다. 그 후, 상대 필드의 카드 1장을 파괴할 수 있다.
③ 이 카드가 자신 필드에 존재하는 한, 자신 필드의 "확격보" 몬스터는 상대가 발동한 카드의 효과를 받지 않는다.`},effectLabels:["① 패에서 특수 소환",'② 자신 카드 파괴하고 "확격보" 마법/함정 세트',"상대 카드 1장 파괴"],script:"lua/c100304.lua",imagePath:null},{id:100305,name:"확격보 - 확보",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["spell","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 필드의 다른 "확격보" 카드 1장을 파괴하고 발동할 수 있다. 덱에서 "확격보" 몬스터 1장을 패에 넣거나 특수 소환한다.`},effectLabels:['① "확격보" 몬스터를 패에 넣거나 특수 소환',"패에 넣는다","특수 소환한다"],script:"lua/c100305.lua",imagePath:null},{id:100306,name:"확격보 - 격리",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["spell","quick-play"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:"① 상대 필드의 몬스터 1장을 대상으로 하고 발동할 수 있다. 그 몬스터의 효과를 턴 종료시까지 무효화한다."},effectLabels:["① 상대 몬스터 1장 효과 무효"],script:"lua/c100306.lua",imagePath:null},{id:100307,name:"확격보 - 보호",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["spell","quick-play"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 카드는 1턴에 1장밖에 발동할 수 없다.
① 자신과 상대의 몬스터끼리가 전투를 실행하는 공격 선언시에 발동할 수 있다. 상대 몬스터의 공격을 무효로 하고, 그 상대 몬스터의 원래 공격력만큼 자신의 LP를 회복한다.
② 자신 필드의 "확격보" 몬스터가 효과로 파괴될 경우, 대신에 묘지의 이 카드를 제외할 수 있다.`},effectLabels:["① 공격 무효, LP 회복","② 대신 묘지의 이 카드를 제외"],script:"lua/c100307.lua",imagePath:null},{id:100308,name:"확격보 연구소",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["spell","field"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 ②의 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 필드에 "확격보" 몬스터가 존재할 경우, 상대가 효과를 발동했을 때 자신의 LP를 200 회복한다.
② 이 카드가 묘지에 존재할 경우, 이 카드를 제외하고 발동할 수 있다. 덱에서 "확격보" 마법 / 함정 카드 1장을 자신 필드에 세트하거나 패에 넣는다.
③ 자신 필드의 몬스터는 전투로 파괴되지 않는다.`},effectLabels:["발동",'② "확격보" 마법/함정 세트 또는 서치',"세트한다","패에 넣는다"],script:"lua/c100308.lua",imagePath:null},{id:100309,name:"확격보 - 탈출",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["trap","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 ①②의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 자신 필드의 카드 1장을 제외하고 발동할 수 있다. 자신 묘지에서 몬스터 1장을 수비 표시로 특수 소환하고, 그 몬스터의 레벨을 자신 필드의 몬스터 1장의 레벨 또는 랭크와 같게 한다. 그 후, 이 효과로 특수 소환한 몬스터를 반드시 포함하여 엑시즈 소환을 할 수 있다.
② 이 카드가 묘지에 존재하고, 자신 필드의 엑시즈 몬스터가 필드에서 묘지로 보내졌을 경우, 이 카드를 제외하고 발동할 수 있다. 그 몬스터를 수비 표시로 특수 소환한다.`},effectLabels:["① 묘지의 몬스터 특수 소환, 레벨 변경","② 엑시즈 몬스터 특수 소환","엑시즈 소환한다"],script:"lua/c100309.lua",imagePath:null},{id:100310,name:"확보하고, 격리하고, 보호하라!",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:'이 카드는 "확격보" 카드로도 취급한다.',types:["trap","normal"],level:null,rank:null,link:null,atk:null,def:null,pendulumScale:null,linkMarkers:null,materials:null,texts:{effect:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 또는 상대 메인 페이즈에 발동할 수 있다. 패의 카드명이 다른 "확격보" 몬스터를 4장까지 공개하고, 공개한 수에 따라 다음 효과를 적용한다.
-1장 이상: 자신의 LP를 1000 회복한다. (공개한 수가 몇 장이든 적용)
-2장: 위 효과에 더해, 필드의 카드 1장을 대상으로 하고 파괴한다.
-3장: 1장 효과에 더해, 필드의 카드 1장을 대상으로 하고 제외한다.
-4장: 1장 효과에 더해, 상대 필드의 카드를 전부 파괴한다.`},effectLabels:['① "확격보" 몬스터 공개'],script:"lua/c100310.lua",imagePath:null},{id:100311,name:"확격보 · 차몽",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","link"],level:null,rank:null,link:2,atk:1400,def:null,pendulumScale:null,linkMarkers:[8,9],materials:"소재: 몬스터 2장",texts:{pendulum:null,monster:`이 카드명의 ②③의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 이 카드의 링크 앞에 존재하는 몬스터의 공격력은 700 오른다.
② 자신 메인 페이즈에 발동할 수 있다. 1500 LP를 지불하고, 덱에서 펜듈럼 카드 2장을 펜듈럼 존에 둔다. 이 효과는 자신의 펜듈럼 존이 모두 비어 있을 경우에만 발동할 수 있다.
③ 자신 메인 페이즈에 발동할 수 있다. 패 1장을 버리고 공격력 또는 수비력이 1400인 몬스터 1장을 패에 넣는다. 이때, 패에 넣은 카드가 "확격보" 카드라면, "확격보 연구소" 1장을 추가로 패에 넣을 수 있다.`},effectLabels:["② LP 1500 지불, 펜듈럼 카드 2장 펜듈럼 존에","③ 패 1장 버리고 공격력/수비력 1400 몬스터 서치",'"확격보 연구소"도 패에 넣기'],script:"lua/c100311.lua",imagePath:null},{id:100312,name:"확격보 · 스카이블루 BA",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","link"],level:null,rank:null,link:5,atk:0,def:null,pendulumScale:null,linkMarkers:[4,6,7,8,9],materials:"소재: 링크 2 몬스터 + 레벨 12 싱크로 몬스터 + 랭크 9 엑시즈 몬스터 + 몬스터 1장 이상",texts:{pendulum:null,monster:`이 카드명의 ②의 효과는 1턴에 1번밖에 사용할 수 없다.
① 이 카드는 필드에 1장밖에 존재할 수 없다.
② 이 카드를 링크 소환에 성공했을 경우 발동할 수 있다. 자신의 묘지에서 가능한 만큼 "확격보" 몬스터를 특수 소환한다.
③ 이 카드 이외의 필드의 "확격보" 몬스터의 공격력과 수비력의 합계만큼 이 카드의 공격력은 상승한다. 링크 몬스터의 수비력은 세지 않는다.
④ 1턴에 2번, 상대가 몬스터 / 마법 / 함정의 효과를 발동했을 때, 자신 필드의 "확격보" 몬스터를 릴리스하고 발동할 수 있다. 그 효과의 발동을 무효로 하고 파괴한다.`},effectLabels:['② 묘지의 "확격보" 몬스터 가능한 만큼 특수 소환',"④ 릴리스하고 발동 무효, 파괴"],script:"lua/c100312.lua",imagePath:null},{id:100313,name:"확격보 · 차덕",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","synchro","pendulum"],level:6,rank:null,link:null,atk:300,def:2200,pendulumScale:10,linkMarkers:null,materials:"소재: 튜너 + 튜너 이외의 몬스터 1장 이상",texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신의 메인 페이즈에 발동할 수 있다. 이 카드를 파괴하고, 자신의 엑스트라 덱 앞면 표시 카드 또는 펜듈럼 존에 놓인 카드 1장을 특수 소환한다. 그 후, 자신 묘지의 몬스터 1장을 특수 소환할 수 있다. 이 효과의 발동 후, 턴 종료시까지 자신은 "확격보" 몬스터밖에 특수 소환할 수 없다.`,monster:`이 카드명의 ①②③의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 이 카드를 싱크로 소환했을 경우, 묘지의 "확격보" 튜너 1장을 수비 표시로 특수 소환한다.
② 이 카드가 파괴될 경우, 이 카드를 자신의 펜듈럼 존에 놓는다.
③ 자신 메인 페이즈에 자신 필드의 몬스터 1장을 파괴하는 것을 코스트로 하여, 이하의 효과 중 하나를 발동할 수 있다.
-자신은 1장 드로우한다.
-덱에서 "확격보" 마법 카드 1장을 패에 넣는다.`},effectLabels:["펜듈럼: 파괴하고 엑스트라 덱/펜듈럼 존의 카드 특수 소환",'① 묘지의 "확격보" 튜너 특수 소환',"③ 1장 드로우",'③ "확격보" 마법 카드 서치',"묘지의 몬스터도 특수 소환","② 파괴되어 펜듈럼 존에 놓기"],script:"lua/c100313.lua",imagePath:null},{id:100314,name:"확격보 · 스카이블루 A",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","synchro","pendulum"],level:12,rank:null,link:null,atk:1500,def:3200,pendulumScale:13,linkMarkers:null,materials:"소재: 레벨 3 튜너 + 튜너 이외의 싱크로 몬스터 1장 이상",texts:{pendulum:`이 카드명의 펜듈럼 효과는 1턴에 1번밖에 사용할 수 없다.
① 자신 또는 상대 메인 페이즈에 이 카드를 파괴하고 발동할 수 있다. 자신 필드의 몬스터 1장을 고르고, 턴 종료시까지 다음 효과를 적용한다.
-그 몬스터는 다른 카드의 효과를 받지 않으며 릴리스할 수 없다.`,monster:`이 카드명의 ②의 효과는 1턴에 1번밖에 사용할 수 없다.
① 이 카드가 필드에 존재하는 한, 자신 필드의 다른 "확격보" 카드는 제외되지 않으며, 자신 필드의 다른 "확격보" 몬스터의 공격력 / 수비력은 700 오른다.
② 자신 메인 페이즈에 발동할 수 있다. 이 카드의 표시 형식을 변경하고, 덱에서 "확격보" 함정 카드 1장을 패에 넣는다.
③ 이 카드와 다른 "확격보" 몬스터가 필드에 존재할 경우, "확격보" 속공 마법 카드 또는 함정 카드는 세트한 턴에도 발동할 수 있으며 패에서도 발동할 수 있다.
④ 이 카드가 자신 필드에 존재하는 한, 자신 필드의 다른 "확격보" 몬스터의 "자신 메인 페이즈에 발동할 수 있다"고 쓰여 있는 효과는 상대 메인 페이즈에도 발동할 수 있다.
⑤ 이 카드가 링크 소재로서 필드에서 보내졌을 경우, 엑스트라 덱 대신 자신의 펜듈럼 존에 놓는다.`},effectLabels:["펜듈럼: 이 카드를 파괴하고 몬스터 1장 보호",'② 표시 형식 변경, "확격보" 함정 서치',"⑤ 링크 소재가 되어 펜듈럼 존에 놓기"],script:"lua/c100314.lua",imagePath:null},{id:100315,name:"확격보 · 스카이블루 B",theme:"확격보",archetypes:["HGB"],setcodes:[3121],treatedAsNote:null,types:["monster","effect","xyz"],level:null,rank:9,link:null,atk:3200,def:1500,pendulumScale:null,linkMarkers:null,materials:"소재: 원래 레벨이 9가 아닌 레벨 9 몬스터 × 2",texts:{pendulum:null,monster:`이 카드명의 ②⑤의 효과는 각각 1턴에 1번밖에 사용할 수 없다.
① 이 카드를 특수 소환했을 경우, 자신 묘지의 카드 1장을 이 카드의 엑시즈 소재로 한다.
② 자신 메인 페이즈에 이 카드의 엑시즈 소재를 1개 제거하고 발동할 수 있다. 상대의 다음 메인 페이즈 2를 스킵하고, 다음 효과 중 하나를 적용할 수 있다.
-자신 묘지 또는 엑스트라 덱의 앞면 표시인, 레벨 또는 랭크가 존재하는 "확격보" 몬스터 1장을 자신 필드에 특수 소환한다. 이 효과로 특수 소환한 몬스터의 원래 레벨 또는 랭크는 9가 되고, 공격력은 1500 오른다. 이 효과로 특수 소환한 몬스터는 이 턴의 엔드 페이즈에 뒷면 표시로 제외된다.
상대 필드의 카드 1장을 대상으로 하고 뒷면 표시로 제외한다.
③ 자신 필드의 엑시즈 몬스터가 전투 또는 효과로 파괴될 경우, 대신 이 카드의 엑시즈 소재를 1개 제거하고 그 파괴를 무효로 할 수 있다.
④ 상대는 이 카드를 제외한 자신 필드의 다른 "확격보" 카드를 효과의 대상으로 할 수 없다.
⑤ 이 카드가 전투로 상대 몬스터를 파괴했을 때 발동할 수 있다. 이 카드의 공격력은 1000 오르고, 이어서 1번 더 공격할 수 있다.`},effectLabels:["① 묘지의 카드 1장을 엑시즈 소재로","② 소재 1개 제거, 상대 메인 페이즈 2 스킵","⑤ 공격력 +1000, 한 번 더 공격",'묘지/엑스트라 덱의 "확격보" 몬스터 특수 소환',"상대 카드 1장 뒷면 제외","적용하지 않는다"],script:"lua/c100315.lua",imagePath:null},{id:100401,name:"스카이블루",theme:"공용",archetypes:[],setcodes:[],treatedAsNote:null,types:["monster","effect","tuner"],level:3,rank:null,link:null,atk:0,def:1800,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
① 이하의 어느 처리를 포함하는 효과가 발동했을 때, 이 카드를 패에서 버리고 발동할 수 있다. 그 효과를 무효로 한다.
●덱에서 카드를 패에 넣는다.
●덱에서 몬스터를 특수 소환한다.
●덱에서 카드를 묘지로 보낸다.`},effectLabels:["① 패에서 버리고 덱을 쓰는 효과 무효"],script:"lua/c100401.lua",imagePath:null},{id:100402,name:"플라워캣",theme:"공용",archetypes:[],setcodes:[],treatedAsNote:null,types:["monster","effect"],level:1,rank:null,link:null,atk:0,def:0,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
① 드로우 페이즈 이외에 어느 플레이어의 메인 덱에서 카드가 패에 넣어졌을 경우, 상대 턴에도 이 카드를 패에서 묘지로 보내고 발동할 수 있다. 이 턴 동안 서로 메인 덱에서 카드를 패에 넣을 수 없다.`},effectLabels:["① 이 턴 덱에서 패에 넣지 못하게"],script:"lua/c100402.lua",imagePath:null},{id:100403,name:"라우트",theme:"공용",archetypes:[],setcodes:[],treatedAsNote:null,types:["monster","effect","tuner"],level:1,rank:null,link:null,atk:0,def:0,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:"① 상대 메인 페이즈에, 이 카드를 패에서 묘지로 보내고 상대 필드의 앞면 표시 효과 몬스터 1장을 대상으로 하여 발동할 수 있다. 그 몬스터의 효과를 턴 종료시까지 무효로 한다."},effectLabels:["① 상대 몬스터 1장 효과 무효"],script:"lua/c100403.lua",imagePath:null},{id:100404,name:"벨",theme:"공용",archetypes:[],setcodes:[],treatedAsNote:null,types:["monster","effect","tuner"],level:3,rank:null,link:null,atk:0,def:1800,pendulumScale:null,linkMarkers:null,materials:null,texts:{pendulum:null,monster:`이 카드명의 효과는 1턴에 1번밖에 사용할 수 없다.
① 이하의 어느 처리를 포함하는 효과가 발동했을 때, 이 카드를 패에서 버리고 발동할 수 있다. 그 발동을 무효로 한다.
●묘지의 카드를 패 / 덱 / 엑스트라 덱에 넣는다.
●묘지의 몬스터를 특수 소환한다.
●묘지의 카드를 제외한다.`},effectLabels:["① 패에서 버리고 묘지를 쓰는 효과 발동 무효"],script:"lua/c100404.lua",imagePath:null}];function ce(t){return t.level??t.rank??t.link??null}function ie(t){const e=t.types;return e.includes("monster")?e.includes("fusion")?10:e.includes("synchro")?11:e.includes("xyz")?12:e.includes("link")?13:e.includes("ritual")?2:e.includes("effect")?1:0:e.includes("spell")?20:30}function Xr(t){return(e,n)=>ie(e)-ie(n)||(ce(n)??-1)-(ce(e)??-1)||e.name.localeCompare(n.name,"ko")||e.id-n.id}const Rt=[{theme:"확격보",name:"Claude 확격보",blurb:"스카이블루 · 확격보와 라우트로 B, BA까지 전개",main:[["스카이블루 · 확격보",2],["확격보 라우트",3],["플라워캣 · 확격보",3],["확격보 끼야",3],["확격보 - 탈출",2],["확격보 - 확보",3],["확격보 - 격리",3],["확격보 - 보호",3],["확보하고, 격리하고, 보호하라!",1],["확격보 연구소",3],["스카이블루",2],["라우트",2]],extra:[["확격보 · 차덕",2],["확격보 · 스카이블루 A",2],["확격보 · 스카이블루 B",2],["확격보 · 차몽",1],["확격보 · 스카이블루 BA",1]]},{theme:"BS",name:"Claude BS",blurb:"바이오 코어 A·D·H로 ADH를 만들고 스카이블루 • BC를 의식 소환",main:[["바이오 코어 A",1],["바이오 코어 D",3],["바이오 코어 H",3],["플라워캣 • BS",3],["스카이블루 • BS",3],["BS 라우트",3],["스카이블루 • BC",3],["BS 플래닝",3],["확격보 - 격리",2],["스카이블루",2],["라우트",3],["벨",1]],extra:[["BS 벨",3],["바이오 코어 ADH",2],["확격보 · 차몽",1]]},{theme:"DH",name:"Claude DH",blurb:"마인화로 버그의 마인·가위의 마인을 융합하고 D 가위로 전개",main:[["스카이블루 · DH",2],["플라워캣 · DH",3],["레밍턴 · DH",3],["DH 차덕",3],["DH 시은",3],["마인화",3],["DH 시선",3],["DH 버그",2],["확격보 - 격리",2],["DH 리본",2],["스카이블루",2],["라우트",2]],extra:[["DH D 고양이",2],["DH D 가위",2],["버그의 마인",2],["가위의 마인",2],["확격보 · 차몽",1]]}],Wr=[{theme:"확격보",name:"Claude 확격보 (패 트랩)",blurb:"엔진 21장에 패 트랩 4장. 펜듈럼으로 BA까지 가고, 상대 전개는 패에서 끊는다",main:[["스카이블루 · 확격보",2],["확격보 라우트",3],["플라워캣 · 확격보",3],["확격보 끼야",3],["확격보 - 탈출",2],["확격보 - 확보",3],["확격보 연구소",3],["확격보 - 격리",2],["스카이블루",2],["라우트",2]],extra:Rt[0].extra},{theme:"BS",name:"Claude BS (패 트랩)",blurb:"코어 엔진에 공용 패 트랩 9장. BC를 세우고 상대 턴엔 패에서 방해",main:[["바이오 코어 A",1],["바이오 코어 D",3],["바이오 코어 H",3],["플라워캣 • BS",3],["스카이블루 • BS",3],["BS 라우트",3],["스카이블루 • BC",3],["BS 플래닝",2],["스카이블루",2],["라우트",3],["벨",3],["플라워캣",1]],extra:Rt[1].extra},{theme:"DH",name:"Claude DH (패 트랩)",blurb:"버그·리벤지를 빼고 패 트랩 4장. 25장으로 초동을 더 자주 잡는다",main:[["스카이블루 · DH",2],["플라워캣 · DH",3],["레밍턴 · DH",3],["DH 차덕",3],["DH 시은",3],["마인화",3],["DH 시선",3],["DH 리본",1],["스카이블루",2],["라우트",2]],extra:Rt[2].extra}];function Se(t,e){const n=r=>r.flatMap(([a,o])=>{const c=e(a);if(c===void 0)throw new Error(`CPU 덱: 없는 카드 ${a}`);return Array(o).fill(c)});return{main:n(t.main),extra:n(t.extra)}}function gt(t,e=[]){const n=Rt.find(c=>c.theme===t),r=[...e],a=[];for(const[c,i]of n.main)for(let f=0;f<i;f++){const E=r.indexOf(c);E>=0?r.splice(E,1):a.push(c)}const o=n.extra.flatMap(([c,i])=>Array(i).fill(c));return{deck:a,extra:o}}const st=Array(10).fill("바이오 코어 H"),pt=(t,e=10)=>Array(e).fill(t);[...pt("DH 차덕",9)],pt("바이오 코어 H"),{...gt("BS",["BS 라우트","바이오 코어 H"])},pt("바이오 코어 H"),[...pt("DH 차덕",7)],pt("바이오 코어 H"),[...pt("DH 시은",8)],gt("BS",["바이오 코어 A","바이오 코어 H"]).deck,[...pt("확격보 - 보호",5)],[...pt("DH 차덕",7)],{...gt("BS",["플라워캣 • BS"])},{...gt("BS",["바이오 코어 A"])},{...gt("DH",["스카이블루 · DH","DH 버그","DH 리벤지"])},{...gt("DH",["DH 시선","DH 버그","DH 리벤지"])},{...gt("확격보",["스카이블루 · 확격보"])};const Nt=zr.slice().sort(Xr()),Qr=new Map(Nt.map(t=>[t.id,t]));new Set(Nt.map(t=>t.id));const jr=Rt.map(t=>({...t,...Se(t,e=>{var n;return(n=Nt.find(r=>r.name===e))==null?void 0:n.id})}));Wr.map(t=>({...t,...Se(t,e=>{var n;return(n=Nt.find(r=>r.name===e))==null?void 0:n.id})}));jr[0];const $r=Object.assign({"../../../../packages/engine/lua/lib/archetype_setcode_constants.lua":ye,"../../../../packages/engine/lua/lib/card_counter_constants.lua":Pe,"../../../../packages/engine/lua/lib/cards_specific_functions.lua":He,"../../../../packages/engine/lua/lib/chain.lua":ke,"../../../../packages/engine/lua/lib/constant.lua":be,"../../../../packages/engine/lua/lib/debug_utility.lua":Ue,"../../../../packages/engine/lua/lib/deprecated_functions.lua":ve,"../../../../packages/engine/lua/lib/proc_equip.lua":Ye,"../../../../packages/engine/lua/lib/proc_fusion.lua":Be,"../../../../packages/engine/lua/lib/proc_fusion_spell.lua":Ve,"../../../../packages/engine/lua/lib/proc_gemini.lua":Ke,"../../../../packages/engine/lua/lib/proc_link.lua":qe,"../../../../packages/engine/lua/lib/proc_maximum.lua":Ze,"../../../../packages/engine/lua/lib/proc_normal.lua":we,"../../../../packages/engine/lua/lib/proc_pendulum.lua":ze,"../../../../packages/engine/lua/lib/proc_persistent.lua":Xe,"../../../../packages/engine/lua/lib/proc_ritual.lua":We,"../../../../packages/engine/lua/lib/proc_rush.lua":Qe,"../../../../packages/engine/lua/lib/proc_skill.lua":je,"../../../../packages/engine/lua/lib/proc_spirit.lua":$e,"../../../../packages/engine/lua/lib/proc_synchro.lua":Je,"../../../../packages/engine/lua/lib/proc_union.lua":tn,"../../../../packages/engine/lua/lib/proc_workaround.lua":en,"../../../../packages/engine/lua/lib/proc_xyz.lua":nn,"../../../../packages/engine/lua/lib/utility.lua":rn}),Jr=Object.assign({"../../../../packages/cards/lua/c100101.lua":an,"../../../../packages/cards/lua/c100102.lua":cn,"../../../../packages/cards/lua/c100103.lua":on,"../../../../packages/cards/lua/c100104.lua":ln,"../../../../packages/cards/lua/c100105.lua":sn,"../../../../packages/cards/lua/c100106.lua":En,"../../../../packages/cards/lua/c100107.lua":un,"../../../../packages/cards/lua/c100108.lua":fn,"../../../../packages/cards/lua/c100109.lua":_n,"../../../../packages/cards/lua/c100110.lua":dn,"../../../../packages/cards/lua/c100111.lua":Tn,"../../../../packages/cards/lua/c100201.lua":Cn,"../../../../packages/cards/lua/c100202.lua":pn,"../../../../packages/cards/lua/c100203.lua":Sn,"../../../../packages/cards/lua/c100204.lua":An,"../../../../packages/cards/lua/c100205.lua":gn,"../../../../packages/cards/lua/c100206.lua":On,"../../../../packages/cards/lua/c100207.lua":Nn,"../../../../packages/cards/lua/c100208.lua":In,"../../../../packages/cards/lua/c100209.lua":hn,"../../../../packages/cards/lua/c100210.lua":mn,"../../../../packages/cards/lua/c100211.lua":Rn,"../../../../packages/cards/lua/c100212.lua":Fn,"../../../../packages/cards/lua/c100213.lua":Dn,"../../../../packages/cards/lua/c100214.lua":Ln,"../../../../packages/cards/lua/c100301.lua":Gn,"../../../../packages/cards/lua/c100302.lua":Mn,"../../../../packages/cards/lua/c100303.lua":xn,"../../../../packages/cards/lua/c100304.lua":yn,"../../../../packages/cards/lua/c100305.lua":Pn,"../../../../packages/cards/lua/c100306.lua":Hn,"../../../../packages/cards/lua/c100307.lua":kn,"../../../../packages/cards/lua/c100308.lua":bn,"../../../../packages/cards/lua/c100309.lua":Un,"../../../../packages/cards/lua/c100310.lua":vn,"../../../../packages/cards/lua/c100311.lua":Yn,"../../../../packages/cards/lua/c100312.lua":Bn,"../../../../packages/cards/lua/c100313.lua":Vn,"../../../../packages/cards/lua/c100314.lua":Kn,"../../../../packages/cards/lua/c100315.lua":qn,"../../../../packages/cards/lua/c100401.lua":Zn,"../../../../packages/cards/lua/c100402.lua":wn,"../../../../packages/cards/lua/c100403.lua":zn,"../../../../packages/cards/lua/c100404.lua":Xn,"../../../../packages/cards/lua/orika.lua":Wn}),Ae=new Map;for(const[t,e]of Object.entries({...$r,...Jr}))Ae.set(t.split("/").pop(),e);let ta=null,ea=null;const na=()=>ea??(ea=import("./evalModel-B9O32fcT.js").then(t=>kr(Nt,t.default))),ra=()=>ta??(ta=fetch(wr).then(t=>t.arrayBuffer()).then(t=>Sr({wasmBinary:t})));self.onmessage=async t=>{const e=t.data;let n;try{const r={core:await ra(),cards:Nt,byId:Qr,readScript:o=>Ae.get(o.split("/").pop())??null,decks:e.decks,firstSeat:e.firstSeat,seed:e.seed.map(o=>BigInt(o)),setup:e.setup,learned:e.deep?await na():void 0},a=Ce(r,e.responses);try{const o={...e.mem,used:new Map(e.mem.used)},c=performance.now()+(e.deep?8e3:6e3),i=e.kind==="chain"?Zr(r,a,e.seat,o,{deadline:c}):pe(r,a,e.seat,o,e.deep?{maxCandidates:12,deadline:c,prior:.1,refineTop:3}:{maxCandidates:12,deadline:c,assumeHandTraps:e.assumeHandTraps});n={id:e.id,answer:i}}finally{a.destroy()}}catch(r){n={id:e.id,error:String(r)}}self.postMessage(n)};export{ia as n,oa as o};
