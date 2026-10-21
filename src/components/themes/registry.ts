// Theme registry: slug -> implementation component.
// Single source of truth for which component renders which theme.
// Add new themes here (and to catalogue-taxonomy.ts), then run:
//   node scripts/generate-theme-data.mjs --update-taxonomy

import type React from "react";
import { MinimalismThemeWebsite } from "./archetypes/MinimalismThemeWebsite";
import { MaximalismWebsite } from "./implementations/MaximalismWebsite";
import { GlassmorphismWebsite } from "./glassmorphism/GlassmorphismWebsite";
import { NeumorphismThemeWebsite } from "./archetypes/NeumorphismThemeWebsite";
import { SkeuomorphismWebsite } from "./implementations/SkeuomorphismWebsite";
import { FlatDesignWebsite } from "./implementations/FlatDesignWebsite";
import { MaterialDesignWebsite } from "./implementations/MaterialDesignWebsite";
import { FluentDesignWebsite } from "./implementations/FluentDesignWebsite";
import { ClaymorphismWebsite } from "./implementations/ClaymorphismWebsite";
import { AuroraUIWebsite } from "./implementations/AuroraUIWebsite";
import { SoftUIWebsite } from "./implementations/SoftUIWebsite";
import { HardUIWebsite } from "./implementations/HardUIWebsite";
import { BrutalismWebsite } from "./implementations/BrutalismWebsite";
import { NeoBrutalismThemeWebsite } from "./archetypes/NeoBrutalismThemeWebsite";
import { NewSkeuomorphismWebsite } from "./implementations/NewSkeuomorphismWebsite";
import { OrganicUIWebsite } from "./implementations/OrganicUIWebsite";
import { GeometricUIWebsite } from "./implementations/GeometricUIWebsite";
import { AbstractUIWebsite } from "./implementations/AbstractUIWebsite";
import { ExperimentalUIWebsite } from "./implementations/ExperimentalUIWebsite";
import { EditorialUIWebsite } from "./implementations/EditorialUIWebsite";
import { ModernDarkWebsite } from "./implementations/ModernDarkWebsite";
import { ModernLightWebsite } from "./implementations/ModernLightWebsite";
import { ModernMonochromeWebsite } from "./implementations/ModernMonochromeWebsite";
import { ModernGradientWebsite } from "./implementations/ModernGradientWebsite";
import { DigitalLuxuryWebsite } from "./implementations/DigitalLuxuryWebsite";
import { ContemporaryMinimalWebsite } from "./implementations/ContemporaryMinimalWebsite";
import { PremiumSaaSWebsite } from "./implementations/PremiumSaaSWebsite";
import { CleanTechWebsite } from "./implementations/CleanTechWebsite";
import { HighTechMinimalWebsite } from "./implementations/HighTechMinimalWebsite";
import { FuturisticMinimalWebsite } from "./implementations/FuturisticMinimalWebsite";
import { BrutalistWebWebsite } from "./implementations/BrutalistWebWebsite";
import { CyberMinimalWebsite } from "./implementations/CyberMinimalWebsite";
import { ModernIndustrialWebsite } from "./implementations/ModernIndustrialWebsite";
import { ModernEditorialWebsite } from "./implementations/ModernEditorialWebsite";
import { ModernCorporateWebsite } from "./implementations/ModernCorporateWebsite";
import { ModernLuxuryWebsite } from "./implementations/ModernLuxuryWebsite";
import { ModernOrganicWebsite } from "./implementations/ModernOrganicWebsite";
import { ModernGeometricWebsite } from "./implementations/ModernGeometricWebsite";
import { ModernExperimentalWebsite } from "./implementations/ModernExperimentalWebsite";
import { ModernArtDirectionWebsite } from "./implementations/ModernArtDirectionWebsite";
import { SwissThemeWebsite } from "./archetypes/SwissThemeWebsite";
import { SwissMinimalismWebsite } from "./implementations/SwissMinimalismWebsite";
import { InternationalTypographicStyleWebsite } from "./implementations/InternationalTypographicStyleWebsite";
import { EditorialThemeWebsite } from "./archetypes/EditorialThemeWebsite";
import { NewspaperWebsite } from "./implementations/NewspaperWebsite";
import { NewspaperModernWebsite } from "./implementations/NewspaperModernWebsite";
import { FashionEditorialWebsite } from "./implementations/FashionEditorialWebsite";
import { LuxuryEditorialWebsite } from "./implementations/LuxuryEditorialWebsite";
import { ArtDirectionWebsite } from "./implementations/ArtDirectionWebsite";
import { TypographyFirstWebsite } from "./implementations/TypographyFirstWebsite";
import { TypeSpecimenWebsite } from "./implementations/TypeSpecimenWebsite";
import { BrutalistPosterWebsite } from "./implementations/BrutalistPosterWebsite";
import { ExpressiveTypographyWebsite } from "./implementations/ExpressiveTypographyWebsite";
import { OversizedTypographyWebsite } from "./implementations/OversizedTypographyWebsite";
import { KineticTypographyWebsite } from "./implementations/KineticTypographyWebsite";
import { SerifEditorialWebsite } from "./implementations/SerifEditorialWebsite";
import { SansEditorialWebsite } from "./implementations/SansEditorialWebsite";
import { NeoEditorialWebsite } from "./implementations/NeoEditorialWebsite";
import { ContemporaryPublishingWebsite } from "./implementations/ContemporaryPublishingWebsite";
import { BookishWebsite } from "./implementations/BookishWebsite";
import { LiteraryWebsite } from "./implementations/LiteraryWebsite";
import { AcademicPaperWebsite } from "./implementations/AcademicPaperWebsite";
import { InstitutionalEditorialWebsite } from "./implementations/InstitutionalEditorialWebsite";
import { CatalogWebsite } from "./implementations/CatalogWebsite";
import { ArchiveWebsite } from "./implementations/ArchiveWebsite";
import { IndependentMagazineWebsite } from "./implementations/IndependentMagazineWebsite";
import { ZineWebsite } from "./implementations/ZineWebsite";
import { ArtJournalWebsite } from "./implementations/ArtJournalWebsite";
import { NewspaperColumnWebsite } from "./implementations/NewspaperColumnWebsite";
import { PosterTypographyWebsite } from "./implementations/PosterTypographyWebsite";
import { LuxuryThemeWebsite } from "./archetypes/LuxuryThemeWebsite";
import { QuietLuxuryWebsite } from "./implementations/QuietLuxuryWebsite";
import { OldMoneyWebsite } from "./implementations/OldMoneyWebsite";
import { NewMoneyWebsite } from "./implementations/NewMoneyWebsite";
import { HighFashionWebsite } from "./implementations/HighFashionWebsite";
import { HauteCoutureWebsite } from "./implementations/HauteCoutureWebsite";
import { JewelryLuxuryWebsite } from "./implementations/JewelryLuxuryWebsite";
import { AutomotiveLuxuryWebsite } from "./implementations/AutomotiveLuxuryWebsite";
import { HospitalityLuxuryWebsite } from "./implementations/HospitalityLuxuryWebsite";
import { PrivateClubWebsite } from "./implementations/PrivateClubWebsite";
import { ExecutiveWebsite } from "./implementations/ExecutiveWebsite";
import { PrestigeWebsite } from "./implementations/PrestigeWebsite";
import { MinimalLuxuryWebsite } from "./implementations/MinimalLuxuryWebsite";
import { DarkLuxuryWebsite } from "./implementations/DarkLuxuryWebsite";
import { MonochromeLuxuryWebsite } from "./implementations/MonochromeLuxuryWebsite";
import { GoldLuxuryWebsite } from "./implementations/GoldLuxuryWebsite";
import { BlackLabelWebsite } from "./implementations/BlackLabelWebsite";
import { BoutiqueWebsite } from "./implementations/BoutiqueWebsite";
import { CosmeticsLuxuryWebsite } from "./implementations/CosmeticsLuxuryWebsite";
import { ArchitecturalLuxuryWebsite } from "./implementations/ArchitecturalLuxuryWebsite";
import { IndustrialWebsite } from "./implementations/IndustrialWebsite";
import { IndustrialBrutalismWebsite } from "./implementations/IndustrialBrutalismWebsite";
import { UtilitarianWebsite } from "./implementations/UtilitarianWebsite";
import { FunctionalistWebsite } from "./implementations/FunctionalistWebsite";
import { EngineeringWebsite } from "./implementations/EngineeringWebsite";
import { SonarWebsite } from "./implementations/SonarWebsite";
import { WorkshopWebsite } from "./implementations/WorkshopWebsite";
import { FactoryWebsite } from "./implementations/FactoryWebsite";
import { MachineryWebsite } from "./implementations/MachineryWebsite";
import { ConstructionWebsite } from "./implementations/ConstructionWebsite";
import { BlueprintWebsite } from "./implementations/BlueprintWebsite";
import { InfrastructureWebsite } from "./implementations/InfrastructureWebsite";
import { UtilityConsoleWebsite } from "./implementations/UtilityConsoleWebsite";
import { OperatorInterfaceWebsite } from "./implementations/OperatorInterfaceWebsite";
import { ControlRoomWebsite } from "./implementations/ControlRoomWebsite";
import { MilitaryUtilityWebsite } from "./implementations/MilitaryUtilityWebsite";
import { FieldEquipmentWebsite } from "./implementations/FieldEquipmentWebsite";
import { CockpitWebsite } from "./implementations/CockpitWebsite";
import { MechanicalWebsite } from "./implementations/MechanicalWebsite";
import { IndustrialDashboardWebsite } from "./implementations/IndustrialDashboardWebsite";
import { TerminalThemeWebsite } from "./archetypes/TerminalThemeWebsite";
import { RetroTerminalWebsite } from "./implementations/RetroTerminalWebsite";
import { HackerTerminalWebsite } from "./implementations/HackerTerminalWebsite";
import { UnixWebsite } from "./implementations/UnixWebsite";
import { CommandLineWebsite } from "./implementations/CommandLineWebsite";
import { DeveloperConsoleWebsite } from "./implementations/DeveloperConsoleWebsite";
import { CybersecurityWebsite } from "./implementations/CybersecurityWebsite";
import { CyberpunkWebsite } from "./implementations/CyberpunkWebsite";
import { CyberNoirWebsite } from "./implementations/CyberNoirWebsite";
import { CyberMinimal2Website } from "./implementations/CyberMinimal2Website";
import { MatrixWebsite } from "./implementations/MatrixWebsite";
import { DigitalGridWebsite } from "./implementations/DigitalGridWebsite";
import { DataGridWebsite } from "./implementations/DataGridWebsite";
import { NetworkOperationsWebsite } from "./implementations/NetworkOperationsWebsite";
import { SocInterfaceWebsite } from "./implementations/SocInterfaceWebsite";
import { ThreatIntelligenceWebsite } from "./implementations/ThreatIntelligenceWebsite";
import { MissionControlMainWebsite } from "./implementations/MissionControlMainWebsite";
import { MainframeWebsite } from "./implementations/MainframeWebsite";
import { CRTWebsite } from "./implementations/CRTWebsite";
import { MonospaceWebsite } from "./implementations/MonospaceWebsite";
import { CodeEditorWebsite } from "./implementations/CodeEditorWebsite";
import { DeveloperToolingWebsite } from "./implementations/DeveloperToolingWebsite";
import { SystemDiagnosticsWebsite } from "./implementations/SystemDiagnosticsWebsite";
import { DarkCommandCenterWebsite } from "./implementations/DarkCommandCenterWebsite";
import { FuturisticWebsite } from "./implementations/FuturisticWebsite";
import { SciFiWebsite } from "./implementations/SciFiWebsite";
import { HardSciFiWebsite } from "./implementations/HardSciFiWebsite";
import { SpacecraftWebsite } from "./implementations/SpacecraftWebsite";
import { SpaceStationWebsite } from "./implementations/SpaceStationWebsite";
import { MissionControlWebsite } from "./implementations/MissionControlWebsite";
import { StarshipWebsite } from "./implementations/StarshipWebsite";
import { OrbitalWebsite } from "./implementations/OrbitalWebsite";
import { SolarpunkWebsite } from "./implementations/SolarpunkWebsite";
import { PostHumanWebsite } from "./implementations/PostHumanWebsite";
import { TranshumanistWebsite } from "./implementations/TranshumanistWebsite";
import { SyntheticWebsite } from "./implementations/SyntheticWebsite";
import { QuantumWebsite } from "./implementations/QuantumWebsite";
import { NeuralInterfaceWebsite } from "./implementations/NeuralInterfaceWebsite";
import { AiInterfaceWebsite } from "./implementations/AiInterfaceWebsite";
import { HolographicWebsite } from "./implementations/HolographicWebsite";
import { VolumetricWebsite } from "./implementations/VolumetricWebsite";
import { ImmersiveWebsite } from "./implementations/ImmersiveWebsite";
import { SciFiHudWebsite } from "./implementations/SciFiHudWebsite";
import { DeepSpaceWebsite } from "./implementations/DeepSpaceWebsite";
import { RetroFuturismWebsite } from "./implementations/RetroFuturismWebsite";
import { FutureIndustrialWebsite } from "./implementations/FutureIndustrialWebsite";
import { FutureLuxuryWebsite } from "./implementations/FutureLuxuryWebsite";
import { FutureMinimalismWebsite } from "./implementations/FutureMinimalismWebsite";
import { RetroClassicWebsite } from "./implementations/RetroClassicWebsite";
import { VintageWebsite } from "./implementations/VintageWebsite";
import { RetroFuturism2Website } from "./implementations/RetroFuturism2Website";
import { Y2KWebsite } from "./implementations/Y2KWebsite";
import { FrutigerAeroWebsite } from "./implementations/FrutigerAeroWebsite";
import { FrutigerMetroWebsite } from "./implementations/FrutigerMetroWebsite";
import { Web10Website } from "./implementations/Web10Website";
import { Web20ClassicWebsite } from "./implementations/Web20ClassicWebsite";
import { OldInternetWebsite } from "./implementations/OldInternetWebsite";
import { WindowsClassicWebsite } from "./implementations/WindowsClassicWebsite";
import { MacOsClassicWebsite } from "./implementations/MacOsClassicWebsite";
import { NinetiesWebWebsite } from "./implementations/NinetiesWebWebsite";
import { TwoThousandsWebWebsite } from "./implementations/TwoThousandsWebWebsite";
import { ArcadeWebsite } from "./implementations/ArcadeWebsite";
import { CrtRetroWebsite } from "./implementations/CrtRetroWebsite";
import { PixelUiWebsite } from "./implementations/PixelUiWebsite";
import { EightBitWebsite } from "./implementations/EightBitWebsite";
import { SixteenBitWebsite } from "./implementations/SixteenBitWebsite";
import { RetroRPGWebsite } from "./implementations/RetroRPGWebsite";
import { DosWebsite } from "./implementations/DosWebsite";
import { VhsWebsite } from "./implementations/VhsWebsite";
import { CassetteWebsite } from "./implementations/CassetteWebsite";
import { AnalogDigitalWebsite } from "./implementations/AnalogDigitalWebsite";
import { RetroConsoleWebsite } from "./implementations/RetroConsoleWebsite";
import { RetroComputingWebsite } from "./implementations/RetroComputingWebsite";
import { SeventiesWebsite } from "./implementations/SeventiesWebsite";
import { EightiesWebsite } from "./implementations/EightiesWebsite";
import { NinetiesWebsite } from "./implementations/NinetiesWebsite";
import { TwoThousandsWebsite } from "./implementations/TwoThousandsWebsite";
import { EarlyDigitalWebsite } from "./implementations/EarlyDigitalWebsite";
import { PopArtWebsite } from "./implementations/PopArtWebsite";
import { NeoPopWebsite } from "./implementations/NeoPopWebsite";
import { MemphisWebsite } from "./implementations/MemphisWebsite";
import { PostmodernWebsite } from "./implementations/PostmodernWebsite";
import { DeconstructivistWebsite } from "./implementations/DeconstructivistWebsite";
import { CollageWebsite } from "./implementations/CollageWebsite";
import { ScrapbookWebsite } from "./implementations/ScrapbookWebsite";
import { StickerBombWebsite } from "./implementations/StickerBombWebsite";
import { GraffitiWebsite } from "./implementations/GraffitiWebsite";
import { StreetArtWebsite } from "./implementations/StreetArtWebsite";
import { ComicBookWebsite } from "./implementations/ComicBookWebsite";
import { GraphicNovelWebsite } from "./implementations/GraphicNovelWebsite";
import { MagazinePopWebsite } from "./implementations/MagazinePopWebsite";
import { PlayfulWebsite } from "./implementations/PlayfulWebsite";
import { WhimsicalWebsite } from "./implementations/WhimsicalWebsite";
import { QuirkyWebsite } from "./implementations/QuirkyWebsite";
import { KitschWebsite } from "./implementations/KitschWebsite";
import { CampWebsite } from "./implementations/CampWebsite";
import { EclecticWebsite } from "./implementations/EclecticWebsite";
import { ChaoticWebsite } from "./implementations/ChaoticWebsite";
import { EclecticMaximalismWebsite } from "./implementations/EclecticMaximalismWebsite";
import { ExpressionistWebsite } from "./implementations/ExpressionistWebsite";
import { OrganicNatureWebsite } from "./implementations/OrganicNatureWebsite";
import { BiophilicWebsite } from "./implementations/BiophilicWebsite";
import { NatureInspiredWebsite } from "./implementations/NatureInspiredWebsite";
import { EarthyWebsite } from "./implementations/EarthyWebsite";
import { EarthTonesWebsite } from "./implementations/EarthTonesWebsite";
import { BotanicalWebsite } from "./implementations/BotanicalWebsite";
import { FloralWebsite } from "./implementations/FloralWebsite";
import { ForestWebsite } from "./implementations/ForestWebsite";
import { DesertWebsite } from "./implementations/DesertWebsite";
import { OceanicWebsite } from "./implementations/OceanicWebsite";
import { CoastalWebsite } from "./implementations/CoastalWebsite";
import { TropicalWebsite } from "./implementations/TropicalWebsite";
import { MountainWebsite } from "./implementations/MountainWebsite";
import { ZenWebsite } from "./implementations/ZenWebsite";
import { MeditativeWebsite } from "./implementations/MeditativeWebsite";
import { WellnessWebsite } from "./implementations/WellnessWebsite";
import { SpaWebsite } from "./implementations/SpaWebsite";
import { NaturalLuxuryWebsite } from "./implementations/NaturalLuxuryWebsite";
import { OrganicMinimalismWebsite } from "./implementations/OrganicMinimalismWebsite";
import { SoftOrganicWebsite } from "./implementations/SoftOrganicWebsite";
import { HandcraftedWebsite } from "./implementations/HandcraftedWebsite";
import { ArtisanalWebsite } from "./implementations/ArtisanalWebsite";
import { ConcreteWebsite } from "./implementations/ConcreteWebsite";
import { ModernistArchitectureWebsite } from "./implementations/ModernistArchitectureWebsite";
import { BauhausWebsite } from "./implementations/BauhausWebsite";
import { InternationalStyleWebsite } from "./implementations/InternationalStyleWebsite";
import { BrutalistArchitectureWebsite } from "./implementations/BrutalistArchitectureWebsite";
import { PostmodernArchitectureWebsite } from "./implementations/PostmodernArchitectureWebsite";
import { MinimalArchitectureWebsite } from "./implementations/MinimalArchitectureWebsite";
import { JapaneseMinimalismWebsite } from "./implementations/JapaneseMinimalismWebsite";
import { ScandinavianDesignWebsite } from "./implementations/ScandinavianDesignWebsite";
import { IndustrialArchitectureWebsite } from "./implementations/IndustrialArchitectureWebsite";
import { ParametricWebsite } from "./implementations/ParametricWebsite";
import { ModularArchitectureWebsite } from "./implementations/ModularArchitectureWebsite";
import { GridArchitectureWebsite } from "./implementations/GridArchitectureWebsite";
import { StructuralWebsite } from "./implementations/StructuralWebsite";
import { SpatialWebsite } from "./implementations/SpatialWebsite";
import { GalleryWebsite } from "./implementations/GalleryWebsite";
import { MuseumWebsite } from "./implementations/MuseumWebsite";
import { ExhibitionWebsite } from "./implementations/ExhibitionWebsite";
import { InteriorDesignWebsite } from "./implementations/InteriorDesignWebsite";
import { UrbanPlanningWebsite } from "./implementations/UrbanPlanningWebsite";
import { BlueprintArchitectureWebsite } from "./implementations/BlueprintArchitectureWebsite";
import { BauhausModernWebsite } from "./implementations/BauhausModernWebsite";
import { DeStijlWebsite } from "./implementations/DeStijlWebsite";
import { ConstructivismWebsite } from "./implementations/ConstructivismWebsite";
import { DadaWebsite } from "./implementations/DadaWebsite";
import { FuturismArtWebsite } from "./implementations/FuturismArtWebsite";
import { SurrealismWebsite } from "./implementations/SurrealismWebsite";
import { ArtDecoWebsite } from "./implementations/ArtDecoWebsite";
import { ArtNouveauWebsite } from "./implementations/ArtNouveauWebsite";
import { InternationalTypographicStyle2Website } from "./implementations/InternationalTypographicStyle2Website";
import { SwissStyleWebsite } from "./implementations/SwissStyleWebsite";
import { Memphis2Website } from "./implementations/Memphis2Website";
import { PostmodernismMovementWebsite } from "./implementations/PostmodernismMovementWebsite";
import { ModernismMovementWebsite } from "./implementations/ModernismMovementWebsite";
import { MinimalismArtWebsite } from "./implementations/MinimalismArtWebsite";
import { ExpressionismMovementWebsite } from "./implementations/ExpressionismMovementWebsite";
import { ConstructivistArtWebsite } from "./implementations/ConstructivistArtWebsite";
import { AvantGardeWebsite } from "./implementations/AvantGardeWebsite";
import { NeoModernismWebsite } from "./implementations/NeoModernismWebsite";
import { NewWaveTypographyWebsite } from "./implementations/NewWaveTypographyWebsite";
import { PunkDesignWebsite } from "./implementations/PunkDesignWebsite";
import { GrungeDesignWebsite } from "./implementations/GrungeDesignWebsite";
import { FashionHouseWebsite } from "./implementations/FashionHouseWebsite";
import { RunwayCoutureWebsite } from "./implementations/RunwayCoutureWebsite";
import { EditorialFashionWebsite } from "./implementations/EditorialFashionWebsite";
import { BeautyWebsite } from "./implementations/BeautyWebsite";
import { CosmeticsWebsite } from "./implementations/CosmeticsWebsite";
import { PerfumeWebsite } from "./implementations/PerfumeWebsite";
import { LuxuryBeautyWebsite } from "./implementations/LuxuryBeautyWebsite";
import { MinimalBeautyWebsite } from "./implementations/MinimalBeautyWebsite";
import { ClinicalBeautyWebsite } from "./implementations/ClinicalBeautyWebsite";
import { HighFashion2Website } from "./implementations/HighFashion2Website";
import { StreetwearWebsite } from "./implementations/StreetwearWebsite";
import { AthleisureWebsite } from "./implementations/AthleisureWebsite";
import { AvantGardeFashionWebsite } from "./implementations/AvantGardeFashionWebsite";
import { MonochromeFashionWebsite } from "./implementations/MonochromeFashionWebsite";
import { SoftFashionWebsite } from "./implementations/SoftFashionWebsite";
import { DarkFashionWebsite } from "./implementations/DarkFashionWebsite";
import { GamingThemeNewWebsite } from "./implementations/GamingThemeNewWebsite";
import { EsportsWebsite } from "./implementations/EsportsWebsite";
import { RpgWebsite } from "./implementations/RpgWebsite";
import { FantasyRpgWebsite } from "./implementations/FantasyRpgWebsite";
import { SciFiRpgWebsite } from "./implementations/SciFiRpgWebsite";
import { MmoWebsite } from "./implementations/MmoWebsite";
import { StrategyWebsite } from "./implementations/StrategyWebsite";
import { TacticalWebsite } from "./implementations/TacticalWebsite";
import { Arcade2Website } from "./implementations/Arcade2Website";
import { DungeonCrawlerWebsite } from "./implementations/DungeonCrawlerWebsite";
import { InventoryUiWebsite } from "./implementations/InventoryUiWebsite";
import { QuestUiWebsite } from "./implementations/QuestUiWebsite";
import { CharacterSheetWebsite } from "./implementations/CharacterSheetWebsite";
import { GameHudWebsite } from "./implementations/GameHudWebsite";
import { AchievementWebsite } from "./implementations/AchievementWebsite";
import { LootCollectibleWebsite } from "./implementations/LootCollectibleWebsite";
import { ClassicFantasyWebsite } from "./implementations/ClassicFantasyWebsite";
import { DarkFantasyLoreWebsite } from "./implementations/DarkFantasyLoreWebsite";
import { HighFantasyKingdomWebsite } from "./implementations/HighFantasyKingdomWebsite";
import { PostApocalypticWebsite } from "./implementations/PostApocalypticWebsite";
import { HorrorGameWebsite } from "./implementations/HorrorGameWebsite";
import { SurvivalCraftWebsite } from "./implementations/SurvivalCraftWebsite";
import { SteampunkWebsite } from "./implementations/SteampunkWebsite";
import { DieselpunkWebsite } from "./implementations/DieselpunkWebsite";
import { PureBlackWebsite } from "./implementations/PureBlackWebsite";
import { OledBlackWebsite } from "./implementations/OledBlackWebsite";
import { MidnightDeepWebsite } from "./implementations/MidnightDeepWebsite";
import { CharcoalWebsite } from "./implementations/CharcoalWebsite";
import { GraphiteStudioWebsite } from "./implementations/GraphiteStudioWebsite";
import { ObsidianVolcanicWebsite } from "./implementations/ObsidianVolcanicWebsite";
import { FilmNoirCinemaWebsite } from "./implementations/FilmNoirCinemaWebsite";
import { DarkEditorialModeWebsite } from "./implementations/DarkEditorialModeWebsite";
import { DarkLuxury2Website } from "./implementations/DarkLuxury2Website";
import { DarkMinimalWebWebsite } from "./implementations/DarkMinimalWebWebsite";
import { DarkGlassWebsite } from "./implementations/DarkGlassWebsite";
import { DarkIndustrialPlantWebsite } from "./implementations/DarkIndustrialPlantWebsite";
import { DarkCyberWebsite } from "./implementations/DarkCyberWebsite";
import { DarkAcademiaLibraryWebsite } from "./implementations/DarkAcademiaLibraryWebsite";
import { DarkFantasyGrimoireWebsite } from "./implementations/DarkFantasyGrimoireWebsite";
import { DarkArtGalleryWebsite } from "./implementations/DarkArtGalleryWebsite";
import { DarkTechTerminalWebsite } from "./implementations/DarkTechTerminalWebsite";
import { DarkCorporateConsortiumWebsite } from "./implementations/DarkCorporateConsortiumWebsite";
import { NightclubBerlinWebsite } from "./implementations/NightclubBerlinWebsite";
import { ShadowSilhouettesWebsite } from "./implementations/ShadowSilhouettesWebsite";
import { BlackAndWhitePhotographyWebsite } from "./implementations/BlackAndWhitePhotographyWebsite";
import { PureWhiteMinimalWebsite } from "./implementations/PureWhiteMinimalWebsite";
import { OffWhiteSneakerWebsite } from "./implementations/OffWhiteSneakerWebsite";
import { PaperWebsite } from "./implementations/PaperWebsite";
import { IvoryPianoAtelierWebsite } from "./implementations/IvoryPianoAtelierWebsite";
import { CreamPastryAtelierWebsite } from "./implementations/CreamPastryAtelierWebsite";
import { WarmWhiteStudioWebsite } from "./implementations/WarmWhiteStudioWebsite";
import { CoolWhiteNordicWebsite } from "./implementations/CoolWhiteNordicWebsite";
import { SoftLightDiffusionWebsite } from "./implementations/SoftLightDiffusionWebsite";
import { LightMinimalWebWebsite } from "./implementations/LightMinimalWebWebsite";
import { LightEditorialMagWebsite } from "./implementations/LightEditorialMagWebsite";
import { LightLuxuryVillaWebsite } from "./implementations/LightLuxuryVillaWebsite";
import { LightGlassFrostWebsite } from "./implementations/LightGlassFrostWebsite";
import { PaperUIWebsite } from "./implementations/PaperUIWebsite";
import { BrightTechHardwareWebsite } from "./implementations/BrightTechHardwareWebsite";
import { AiryBreezeWebsite } from "./implementations/AiryBreezeWebsite";
import { CleanWhiteHygieneWebsite } from "./implementations/CleanWhiteHygieneWebsite";
import { HighKeyStudioWebsite } from "./implementations/HighKeyStudioWebsite";
import { PaperFoldWebsite } from "./implementations/PaperFoldWebsite";
import { OrigamiWebsite } from "./implementations/OrigamiWebsite";
import { AntiqueWebsite } from "./implementations/AntiqueWebsite";
import { MoleskineSketchbookWebsite } from "./implementations/MoleskineSketchbookWebsite";
import { LeatherJournalWebsite } from "./implementations/LeatherJournalWebsite";
import { HandwrittenLetterWebsite } from "./implementations/HandwrittenLetterWebsite";
import { HandDrawnIllustrationWebsite } from "./implementations/HandDrawnIllustrationWebsite";
import { DoodleNotebookWebsite } from "./implementations/DoodleNotebookWebsite";
import { SumieInkWashWebsite } from "./implementations/SumieInkWashWebsite";
import { WatercolorBotanicalWebsite } from "./implementations/WatercolorBotanicalWebsite";
import { PrintmakingStudioWebsite } from "./implementations/PrintmakingStudioWebsite";
import { RisographWebsite } from "./implementations/RisographWebsite";
import { ScreenPrintSerigraphyWebsite } from "./implementations/ScreenPrintSerigraphyWebsite";
import { LetterpressAtelierWebsite } from "./implementations/LetterpressAtelierWebsite";
import { WoodblockMokuHangaWebsite } from "./implementations/WoodblockMokuHangaWebsite";
import { CollagePaperTornWebsite } from "./implementations/CollagePaperTornWebsite";
import { CraftMakerWorkshopWebsite } from "./implementations/CraftMakerWorkshopWebsite";
import { StationeryDeskAtelierWebsite } from "./implementations/StationeryDeskAtelierWebsite";
import { CyanotypeBlueprintWebsite } from "./implementations/CyanotypeBlueprintWebsite";
import { MedievalParchmentCodexWebsite } from "./implementations/MedievalParchmentCodexWebsite";
import { ThermalReceiptPrintWebsite } from "./implementations/ThermalReceiptPrintWebsite";
import { VintageTicketStubWebsite } from "./implementations/VintageTicketStubWebsite";
import { SwissPosterGridWebsite } from "./implementations/SwissPosterGridWebsite";
import { ChromeMirrorWebsite } from "./implementations/ChromeMirrorWebsite";
import { LiquidChromeTypographyWebsite } from "./implementations/LiquidChromeTypographyWebsite";
import { SilversmithAtelierWebsite } from "./implementations/SilversmithAtelierWebsite";
import { TitaniumAerospaceWebsite } from "./implementations/TitaniumAerospaceWebsite";
import { StructuralSteelMillWebsite } from "./implementations/StructuralSteelMillWebsite";
import { BrushedMetalAudioWebsite } from "./implementations/BrushedMetalAudioWebsite";
import { ArtisanalCopperCookwareWebsite } from "./implementations/ArtisanalCopperCookwareWebsite";
import { BronzeSculptureFoundryWebsite } from "./implementations/BronzeSculptureFoundryWebsite";
import { GoldBullionVaultWebsite } from "./implementations/GoldBullionVaultWebsite";
import { RoseGoldHorologyWebsite } from "./implementations/RoseGoldHorologyWebsite";
import { WroughtIronBlacksmithWebsite } from "./implementations/WroughtIronBlacksmithWebsite";
import { IndustrialExpandedMetalWebsite } from "./implementations/IndustrialExpandedMetalWebsite";
import { PolishedMetalSculptureWebsite } from "./implementations/PolishedMetalSculptureWebsite";
import { CncMachinedBilletWebsite } from "./implementations/CncMachinedBilletWebsite";
import { HighReflectiveSafetyWebsite } from "./implementations/HighReflectiveSafetyWebsite";
import { IridescentPearlWebsite } from "./implementations/IridescentPearlWebsite";
import { NeonSignWebsite } from "./implementations/NeonSignWebsite";
import { SynthwaveNeonGridWebsite } from "./implementations/SynthwaveNeonGridWebsite";
import { LaserOpticsLabWebsite } from "./implementations/LaserOpticsLabWebsite";
import { PhosphorGlowWebsite } from "./implementations/PhosphorGlowWebsite";
import { LuminousRadianceWebsite } from "./implementations/LuminousRadianceWebsite";
import { DeepSeaBioluminescenceWebsite } from "./implementations/DeepSeaBioluminescenceWebsite";
import { TeslaCoilDischargeWebsite } from "./implementations/TeslaCoilDischargeWebsite";
import { UvFluorescenceLabWebsite } from "./implementations/UvFluorescenceLabWebsite";
import { BlacklightPosterRaveWebsite } from "./implementations/BlacklightPosterRaveWebsite";
import { MatrixLedDisplayWebsite } from "./implementations/MatrixLedDisplayWebsite";
import { LongExposureTrafficWebsite } from "./implementations/LongExposureTrafficWebsite";
import { QuantumParticleColliderWebsite } from "./implementations/QuantumParticleColliderWebsite";
import { MagneticToroidFieldWebsite } from "./implementations/MagneticToroidFieldWebsite";
import { AuroraBorealisTromsoWebsite } from "./implementations/AuroraBorealisTromsoWebsite";
import { ElectricGradientFlowWebsite } from "./implementations/ElectricGradientFlowWebsite";
import { CyberGlowInterfaceWebsite } from "./implementations/CyberGlowInterfaceWebsite";
import { RadialGlowOrbWebsite } from "./implementations/RadialGlowOrbWebsite";
import { AmbientBacklightWebsite } from "./implementations/AmbientBacklightWebsite";
import { KandinskyAbstractCompositionsWebsite } from "./implementations/KandinskyAbstractCompositionsWebsite";
import { GenerativeCanvasFlowWebsite } from "./implementations/GenerativeCanvasFlowWebsite";
import { ProceduralTerrainGenerationWebsite } from "./implementations/ProceduralTerrainGenerationWebsite";
import { HardEdgeGeometricAbstractionWebsite } from "./implementations/HardEdgeGeometricAbstractionWebsite";
import { LiquidHydrodynamicsWebsite } from "./implementations/LiquidHydrodynamicsWebsite";
import { FluidSimulationNavierStokesWebsite } from "./implementations/FluidSimulationNavierStokesWebsite";
import { OrganicMetaballBlobWebsite } from "./implementations/OrganicMetaballBlobWebsite";
import { SineWaveAcousticsWebsite } from "./implementations/SineWaveAcousticsWebsite";
import { SilkRibbonGymnasticsWebsite } from "./implementations/SilkRibbonGymnasticsWebsite";
import { Subdivision3dMeshWebsite } from "./implementations/Subdivision3dMeshWebsite";
import { PerlinNoiseTextureWebsite } from "./implementations/PerlinNoiseTextureWebsite";
import { FilmGrainPhotographyWebsite } from "./implementations/FilmGrainPhotographyWebsite";
import { GlitchArtWebsite } from "./implementations/GlitchArtWebsite";
import { CathodeRayTubeDistortionWebsite } from "./implementations/CathodeRayTubeDistortionWebsite";
import { PrismaticAberrationLensWebsite } from "./implementations/PrismaticAberrationLensWebsite";
import { MandelbrotFractalZoomWebsite } from "./implementations/MandelbrotFractalZoomWebsite";
import { TopographicSurveyContourWebsite } from "./implementations/TopographicSurveyContourWebsite";
import { PerlinNoiseWebsite } from "./implementations/PerlinNoiseWebsite";
import { CadWireframeVectorWebsite } from "./implementations/CadWireframeVectorWebsite";
import { IllustratorGradientMeshWebsite } from "./implementations/IllustratorGradientMeshWebsite";
import { LiquidMetalWebsite } from "./implementations/LiquidMetalWebsite";
import { MetamorphicGeometryWebsite } from "./implementations/MetamorphicGeometryWebsite";
import { VhsTapeGlitchWebsite } from "./implementations/VhsTapeGlitchWebsite";
import { AvcDatamoshIFrameWebsite } from "./implementations/AvcDatamoshIFrameWebsite";
import { HexDumpCorruptedFileWebsite } from "./implementations/HexDumpCorruptedFileWebsite";
import { BrokenUiShatteredWebsite } from "./implementations/BrokenUiShatteredWebsite";
import { KernelPanicErrorStateWebsite } from "./implementations/KernelPanicErrorStateWebsite";
import { MeltdownSystemFailureWebsite } from "./implementations/MeltdownSystemFailureWebsite";
import { BitRotDigitalDecayWebsite } from "./implementations/BitRotDigitalDecayWebsite";
import { RfSignalInterferenceWebsite } from "./implementations/RfSignalInterferenceWebsite";
import { WhiteNoiseStaticTelevisionWebsite } from "./implementations/WhiteNoiseStaticTelevisionWebsite";
import { ArcadeCrtScanlinesWebsite } from "./implementations/ArcadeCrtScanlinesWebsite";
import { Anaglyph3dChromaticShiftWebsite } from "./implementations/Anaglyph3dChromaticShiftWebsite";
import { AsdfPixelSortWebsite } from "./implementations/AsdfPixelSortWebsite";
import { JpegCompressionArtifactWebsite } from "./implementations/JpegCompressionArtifactWebsite";
import { LoFiCassetteTapeWebsite } from "./implementations/LoFiCassetteTapeWebsite";
import { DegradedDigitalMpegWebsite } from "./implementations/DegradedDigitalMpegWebsite";
import { BrokenDeconstructedTypographyWebsite } from "./implementations/BrokenDeconstructedTypographyWebsite";
import { PlayfulToyBlocksWebsite } from "./implementations/PlayfulToyBlocksWebsite";
import { FriendlyWelcomingCommunityWebsite } from "./implementations/FriendlyWelcomingCommunityWebsite";
import { KawaiiStationeryPetWebsite } from "./implementations/KawaiiStationeryPetWebsite";
import { SoftCloudUiWebsite } from "./implementations/SoftCloudUiWebsite";
import { ChromaticConfettiStudioWebsite } from "./implementations/ChromaticConfettiStudioWebsite";
import { BubblySoapBubbleWebsite } from "./implementations/BubblySoapBubbleWebsite";
import { VintageTinToyRoboticsWebsite } from "./implementations/VintageTinToyRoboticsWebsite";
import { ArtisanalCandyConfectioneryWebsite } from "./implementations/ArtisanalCandyConfectioneryWebsite";
import { NordicPastelLivingWebsite } from "./implementations/NordicPastelLivingWebsite";
import { DieCutVinylStickerPackWebsite } from "./implementations/DieCutVinylStickerPackWebsite";
import { HandCraftedEditorialIllustrationWebsite } from "./implementations/HandCraftedEditorialIllustrationWebsite";
import { BrandMascotCharacterStudioWebsite } from "./implementations/BrandMascotCharacterStudioWebsite";
import { CharacterDrivenGamingWebsite } from "./implementations/CharacterDrivenGamingWebsite";
import { VintageToonRubberhoseAnimationWebsite } from "./implementations/VintageToonRubberhoseAnimationWebsite";
import { WonderSproutChildrensMagazineWebsite } from "./implementations/WonderSproutChildrensMagazineWebsite";
import { GenZStreetwearPopCultureWebsite } from "./implementations/GenZStreetwearPopCultureWebsite";
import { PlayfulGadgetInventionLabWebsite } from "./implementations/PlayfulGadgetInventionLabWebsite";
import { HabitPetGamifiedAppWebsite } from "./implementations/HabitPetGamifiedAppWebsite";
import { VibeCircleSpatialSocialWebsite } from "./implementations/VibeCircleSpatialSocialWebsite";
import { BotanicalApothecaryRitualsWebsite } from "./implementations/BotanicalApothecaryRitualsWebsite";
import { GlobalHorizonEnterpriseConsultingWebsite } from "./implementations/GlobalHorizonEnterpriseConsultingWebsite";
import { CloudScaleEnterpriseInfrastructureWebsite } from "./implementations/CloudScaleEnterpriseInfrastructureWebsite";
import { SovereignWealthEndowmentWebsite } from "./implementations/SovereignWealthEndowmentWebsite";
import { BespokeManagementAdvisoryWebsite } from "./implementations/BespokeManagementAdvisoryWebsite";
import { QuantitativeAssetTerminalWebsite } from "./implementations/QuantitativeAssetTerminalWebsite";
import { PrivateWealthVaultBankingWebsite } from "./implementations/PrivateWealthVaultBankingWebsite";
import { AppellateJurisLawChambersWebsite } from "./implementations/AppellateJurisLawChambersWebsite";
import { CivicPublicServicePortalWebsite } from "./implementations/CivicPublicServicePortalWebsite";
import { CharteredActuarialAuditWebsite } from "./implementations/CharteredActuarialAuditWebsite";
import { ChiefExecutiveSuiteDeskWebsite } from "./implementations/ChiefExecutiveSuiteDeskWebsite";
import { HyperScaleDevOpsPlatformWebsite } from "./implementations/HyperScaleDevOpsPlatformWebsite";
import { EnterpriseScaleWorkflowEngineWebsite } from "./implementations/EnterpriseScaleWorkflowEngineWebsite";
import { DataLakehouseEnterprisePlatformWebsite } from "./implementations/DataLakehouseEnterprisePlatformWebsite";
import { SupplyChainOperationsControlWebsite } from "./implementations/SupplyChainOperationsControlWebsite";
import { ExecutiveBiAnalyticsHubWebsite } from "./implementations/ExecutiveBiAnalyticsHubWebsite";
import { RealTimeTelemetryAnalyticsWebsite } from "./implementations/RealTimeTelemetryAnalyticsWebsite";
import { FlowStateProductivityWorkspaceWebsite } from "./implementations/FlowStateProductivityWorkspaceWebsite";
import { KanbanBpmWorkflowOrchestratorWebsite } from "./implementations/KanbanBpmWorkflowOrchestratorWebsite";
import { AgileSprintRoadmapMatrixWebsite } from "./implementations/AgileSprintRoadmapMatrixWebsite";
import { ApiGatewayDeveloperPortalWebsite } from "./implementations/ApiGatewayDeveloperPortalWebsite";
import { FinancialTerminalWebsite } from "./implementations/FinancialTerminalWebsite";
import { HighFrequencyTradingOrderBookWebsite } from "./implementations/HighFrequencyTradingOrderBookWebsite";
import { AmberAmberOrangeMarketTerminalWebsite } from "./implementations/AmberAmberOrangeMarketTerminalWebsite";
import { StochasticQuantModelTerminalWebsite } from "./implementations/StochasticQuantModelTerminalWebsite";
import { RealTimeMarketDataConsensusFeedWebsite } from "./implementations/RealTimeMarketDataConsensusFeedWebsite";
import { CryptoWebsite } from "./implementations/CryptoWebsite";
import { DeFiProtocolYieldVaultWebsite } from "./implementations/DeFiProtocolYieldVaultWebsite";
import { NeoBankingCardWalletFintechWebsite } from "./implementations/NeoBankingCardWalletFintechWebsite";
import { CommercialCorporateTreasuryBankingWebsite } from "./implementations/CommercialCorporateTreasuryBankingWebsite";
import { AccountingWebsite } from "./implementations/AccountingWebsite";
import { MultiAssetFamilyOfficePortfolioWebsite } from "./implementations/MultiAssetFamilyOfficePortfolioWebsite";
import { VentureCapitalDealFlowPipelineWebsite } from "./implementations/VentureCapitalDealFlowPipelineWebsite";
import { EnterpriseValueAtRiskVaRMonitorWebsite } from "./implementations/EnterpriseValueAtRiskVaRMonitorWebsite";
import { MacroEconomicGlobalIndicatorForecastWebsite } from "./implementations/MacroEconomicGlobalIndicatorForecastWebsite";
import { InteractiveD3HierarchicalDataVisualizerWebsite } from "./implementations/InteractiveD3HierarchicalDataVisualizerWebsite";
import { DataDenseTelemetryGridWebsite } from "./implementations/DataDenseTelemetryGridWebsite";
import { AstrophysicsRadioTelescopeDashboardWebsite } from "./implementations/AstrophysicsRadioTelescopeDashboardWebsite";
import { OpenTelemetryDistributedTracerWebsite } from "./implementations/OpenTelemetryDistributedTracerWebsite";
import { InfrastructureHealthSentinelWebsite } from "./implementations/InfrastructureHealthSentinelWebsite";
import { OncologyClinicalTrialProtocolWebsite } from "./implementations/OncologyClinicalTrialProtocolWebsite";
import { HospitalEmergencyTriageSystemWebsite } from "./implementations/HospitalEmergencyTriageSystemWebsite";
import { PreventativeHealthLongevityPortalWebsite } from "./implementations/PreventativeHealthLongevityPortalWebsite";
import { BiopharmaceuticalFormulationLabWebsite } from "./implementations/BiopharmaceuticalFormulationLabWebsite";
import { SpectroscopyMassSpectrometryLabWebsite } from "./implementations/SpectroscopyMassSpectrometryLabWebsite";
import { HighEnergyParticleScientificLabWebsite } from "./implementations/HighEnergyParticleScientificLabWebsite";
import { ResearchInstituteObservatoryWebsite } from "./implementations/ResearchInstituteObservatoryWebsite";
import { CRISPRGeneticsBiotechWebsite } from "./implementations/CRISPRGeneticsBiotechWebsite";
import { GenomicSequencingPipelineWebsite } from "./implementations/GenomicSequencingPipelineWebsite";
import { CryoElectronMicroscopyAtlasWebsite } from "./implementations/CryoElectronMicroscopyAtlasWebsite";
import { SurgicalRoboticsTelemetryWebsite } from "./implementations/SurgicalRoboticsTelemetryWebsite";
import { MultiCampusHospitalNetworkWebsite } from "./implementations/MultiCampusHospitalNetworkWebsite";
import { MolecularPathologyDiagnosticsWebsite } from "./implementations/MolecularPathologyDiagnosticsWebsite";
import { ClinicalDashboardWebsite } from "./implementations/ClinicalDashboardWebsite";
import { VolumetricScientificVisualizerWebsite } from "./implementations/VolumetricScientificVisualizerWebsite";
import { BioinformaticsPhylogenyPipelineWebsite } from "./implementations/BioinformaticsPhylogenyPipelineWebsite";
import { NeuralBrainConnectomeWebsite } from "./implementations/NeuralBrainConnectomeWebsite";
import { MolecularDynamicsSimulationWebsite } from "./implementations/MolecularDynamicsSimulationWebsite";
import { ScholarlyFacultySymposiumWebsite } from "./implementations/ScholarlyFacultySymposiumWebsite";
import { CollegiateUniversityCampusWebsite } from "./implementations/CollegiateUniversityCampusWebsite";
import { InterdisciplinaryResearchLabWebsite } from "./implementations/InterdisciplinaryResearchLabWebsite";
import { BibliothecaManuscriptArchiveWebsite } from "./implementations/BibliothecaManuscriptArchiveWebsite";
import { EnterpriseKnowledgeBaseHubWebsite } from "./implementations/EnterpriseKnowledgeBaseHubWebsite";
import { DeveloperApiDocPortalWebsite } from "./implementations/DeveloperApiDocPortalWebsite";
import { InteractiveDigitalTextbookWebsite } from "./implementations/InteractiveDigitalTextbookWebsite";
import { AdaptiveLearningPlatformWebsite } from "./implementations/AdaptiveLearningPlatformWebsite";
import { MasterClassOnlineCourseWebsite } from "./implementations/MasterClassOnlineCourseWebsite";
import { PomodoroFocusedStudySpaceWebsite } from "./implementations/PomodoroFocusedStudySpaceWebsite";
import { SpacedRepetitionFlashcardDeckWebsite } from "./implementations/SpacedRepetitionFlashcardDeckWebsite";
import { PeerReviewedScholarlyJournalWebsite } from "./implementations/PeerReviewedScholarlyJournalWebsite";
import { OpenAccessPreprintPublishingWebsite } from "./implementations/OpenAccessPreprintPublishingWebsite";
import { EducationalEssayReviewMagazineWebsite } from "./implementations/EducationalEssayReviewMagazineWebsite";
import { UniversityAuditoriumLectureHallWebsite } from "./implementations/UniversityAuditoriumLectureHallWebsite";
import { UniversalEncyclopediaReferenceWebsite } from "./implementations/UniversalEncyclopediaReferenceWebsite";
import { WanderlustTravelEditorialMagazineWebsite } from "./implementations/WanderlustTravelEditorialMagazineWebsite";
import { ExpeditionLogTravelJournalWebsite } from "./implementations/ExpeditionLogTravelJournalWebsite";
import { MapWebsite } from "./implementations/MapWebsite";
import { TopographicCartographicSurveyWebsite } from "./implementations/TopographicCartographicSurveyWebsite";
import { GlobalThematicAtlasWebsite } from "./implementations/GlobalThematicAtlasWebsite";
import { AntarcticPolarExpeditionWebsite } from "./implementations/AntarcticPolarExpeditionWebsite";
import { AlpineMountaineeringSummitWebsite } from "./implementations/AlpineMountaineeringSummitWebsite";
import { PacificCoastHighwayRoadTripWebsite } from "./implementations/PacificCoastHighwayRoadTripWebsite";
import { BackcountryWildernessOutfitterWebsite } from "./implementations/BackcountryWildernessOutfitterWebsite";
import { YosemiteNationalParkSanctuaryWebsite } from "./implementations/YosemiteNationalParkSanctuaryWebsite";
import { BrutalistSubterraneanUrbanExplorerWebsite } from "./implementations/BrutalistSubterraneanUrbanExplorerWebsite";
import { GrandConciergeBespokeHospitalityWebsite } from "./implementations/GrandConciergeBespokeHospitalityWebsite";
import { BoutiqueArtDecoHotelWebsite } from "./implementations/BoutiqueArtDecoHotelWebsite";
import { OverwaterBungalowTropicalResortWebsite } from "./implementations/OverwaterBungalowTropicalResortWebsite";
import { GlobalAirwaysFlightBookingWebsite } from "./implementations/GlobalAirwaysFlightBookingWebsite";
import { AvionicsFlightDeckAviationWebsite } from "./implementations/AvionicsFlightDeckAviationWebsite";
import { TransatlanticMaritimeVesselWebsite } from "./implementations/TransatlanticMaritimeVesselWebsite";
import { InertialWaypointNavigationWebsite } from "./implementations/InertialWaypointNavigationWebsite";
import { GeospatialSatelliteEarthEngineWebsite } from "./implementations/GeospatialSatelliteEarthEngineWebsite";
import { MichelinTastingMenuRestaurantWebsite } from "./implementations/MichelinTastingMenuRestaurantWebsite";
import { FineDiningWebsite } from "./implementations/FineDiningWebsite";
import { ArtisanalSpecialtyCoffeeRoastersWebsite } from "./implementations/ArtisanalSpecialtyCoffeeRoastersWebsite";
import { ArtisanSourdoughPatisserieWebsite } from "./implementations/ArtisanSourdoughPatisserieWebsite";
import { GastronomiqueCulinaryMagazineWebsite } from "./implementations/GastronomiqueCulinaryMagazineWebsite";
import { CulinaryRecipeStudioWebsite } from "./implementations/CulinaryRecipeStudioWebsite";
import { CulinaryAcademyTechniquesWebsite } from "./implementations/CulinaryAcademyTechniquesWebsite";
import { GourmetEpicureanPantryWebsite } from "./implementations/GourmetEpicureanPantryWebsite";
import { BiodynamicOrganicMarketWebsite } from "./implementations/BiodynamicOrganicMarketWebsite";
import { PastoralFarmToTableBistroWebsite } from "./implementations/PastoralFarmToTableBistroWebsite";
import { HeritageBoutiqueAubergeWebsite } from "./implementations/HeritageBoutiqueAubergeWebsite";
import { SpeakeasyMixologyCocktailLoungeWebsite } from "./implementations/SpeakeasyMixologyCocktailLoungeWebsite";
import { CoffeeWebsite } from "./implementations/CoffeeWebsite";
import { GrandCruTerroirWineEditorialWebsite } from "./implementations/GrandCruTerroirWineEditorialWebsite";
import { PrivateEstateChaletSanctuaryWebsite } from "./implementations/PrivateEstateChaletSanctuaryWebsite";
import { NightMarketStreetFoodCollectiveWebsite } from "./implementations/NightMarketStreetFoodCollectiveWebsite";
import { IndieWebPersonalDigitalGardenWebsite } from "./implementations/IndieWebPersonalDigitalGardenWebsite";
import { WebExperimentalistBrutalistPlaygroundWebsite } from "./implementations/WebExperimentalistBrutalistPlaygroundWebsite";
import { GenerativeDigitalArtGalleryWebsite } from "./implementations/GenerativeDigitalArtGalleryWebsite";
import { InternetCoreNostalgiaCyberspaceWebsite } from "./implementations/InternetCoreNostalgiaCyberspaceWebsite";
import { NeoWebHyperdimensionalPortalWebsite } from "./implementations/NeoWebHyperdimensionalPortalWebsite";
import { CreativeCodingAlgorithmicCanvasWebsite } from "./implementations/CreativeCodingAlgorithmicCanvasWebsite";
import { AvantGardeDesignStudioWebsite } from "./implementations/AvantGardeDesignStudioWebsite";
import { BespokeCreativeAgencyRosterWebsite } from "./implementations/BespokeCreativeAgencyRosterWebsite";
import { MultiDisciplinaryPortfolioShowcaseWebsite } from "./implementations/MultiDisciplinaryPortfolioShowcaseWebsite";
import { ExecutivePersonalBrandAdvisoryWebsite } from "./implementations/ExecutivePersonalBrandAdvisoryWebsite";
import { CreatorEconomyMonetizationEngineWebsite } from "./implementations/CreatorEconomyMonetizationEngineWebsite";
import { ExperimentalElectronicMusicArtistWebsite } from "./implementations/ExperimentalElectronicMusicArtistWebsite";
import { CinemathequeIndependentFilmArchiveWebsite } from "./implementations/CinemathequeIndependentFilmArchiveWebsite";
import { MediumFormatEditorialPhotographyWebsite } from "./implementations/MediumFormatEditorialPhotographyWebsite";
import { VirtualAntiquitiesDigitalMuseumWebsite } from "./implementations/VirtualAntiquitiesDigitalMuseumWebsite";
import { SovereignMediaOnlineArchiveWebsite } from "./implementations/SovereignMediaOnlineArchiveWebsite";
import { TacticalAviationHeadsUpDisplayWebsite } from "./implementations/TacticalAviationHeadsUpDisplayWebsite";
import { IndustrialSubstationScadaControlPanelWebsite } from "./implementations/IndustrialSubstationScadaControlPanelWebsite";
import { RealTimeTelemetryMissionDashboardWebsite } from "./implementations/RealTimeTelemetryMissionDashboardWebsite";
import { GlobalEmergencyOperationsCommandCenterWebsite } from "./implementations/GlobalEmergencyOperationsCommandCenterWebsite";
import { AerospaceAvionicsInstrumentPanelWebsite } from "./implementations/AerospaceAvionicsInstrumentPanelWebsite";
import { SyntheticInfrastructureMonitoringSystemWebsite } from "./implementations/SyntheticInfrastructureMonitoringSystemWebsite";
import { EventHorizonTicketingBoxOfficeWebsite } from "./implementations/EventHorizonTicketingBoxOfficeWebsite";
import { ArtisanRetailPointOfSaleTerminalWebsite } from "./implementations/ArtisanRetailPointOfSaleTerminalWebsite";
import { OmniWarehouseLogisticsInventoryWebsite } from "./implementations/OmniWarehouseLogisticsInventoryWebsite";
import { MapInterfaceWebsite } from "./implementations/MapInterfaceWebsite";
import { InteractiveChronologicalTimelineExplorerWebsite } from "./implementations/InteractiveChronologicalTimelineExplorerWebsite";
import { ExecutiveSchedulingCalendarMatrixWebsite } from "./implementations/ExecutiveSchedulingCalendarMatrixWebsite";
import { SpreadsheetWebsite } from "./implementations/SpreadsheetWebsite";
import { KanbanWebsite } from "./implementations/KanbanWebsite";
import { CloudStorageDriveFileManagerWebsite } from "./implementations/CloudStorageDriveFileManagerWebsite";
import { SpatialDataTopologyExplorerWebsite } from "./implementations/SpatialDataTopologyExplorerWebsite";
import { EncryptedP2PMessagingNetworkWebsite } from "./implementations/EncryptedP2PMessagingNetworkWebsite";
import { RealTimeStreamChatInterfaceWebsite } from "./implementations/RealTimeStreamChatInterfaceWebsite";
import { AlgorithmicCurationSocialFeedWebsite } from "./implementations/AlgorithmicCurationSocialFeedWebsite";
import { TechnicalArchitectureDiscourseForumWebsite } from "./implementations/TechnicalArchitectureDiscourseForumWebsite";
import { CollaborativeEncyclopedicKnowledgeWikiWebsite } from "./implementations/CollaborativeEncyclopedicKnowledgeWikiWebsite";
import { SemanticOntologyKnowledgeGraphWebsite } from "./implementations/SemanticOntologyKnowledgeGraphWebsite";
import { VisualShaderDataflowNodeGraphWebsite } from "./implementations/VisualShaderDataflowNodeGraphWebsite";
import { InfiniteCollaborativeDesignCanvasWebsite } from "./implementations/InfiniteCollaborativeDesignCanvasWebsite";
import { RealtimeTeamSpatialWhiteboardWebsite } from "./implementations/RealtimeTeamSpatialWhiteboardWebsite";
import { SystemsEngineeringDiagrammaticEngineWebsite } from "./implementations/SystemsEngineeringDiagrammaticEngineWebsite";
import { StatechartBusinessLogicFlowchartWebsite } from "./implementations/StatechartBusinessLogicFlowchartWebsite";
import { HighPerformanceVirtualDataGridWebsite } from "./implementations/HighPerformanceVirtualDataGridWebsite";
import { UniversalOmniSearchCommandPaletteWebsite } from "./implementations/UniversalOmniSearchCommandPaletteWebsite";
import { ManifestoAntiSaaSCollectionManifestoWebsite } from "./implementations/ManifestoAntiSaaSCollectionManifestoWebsite";
import { SubversiveAntiDesignCounterCultureWebsite } from "./implementations/SubversiveAntiDesignCounterCultureWebsite";
import { HostileDeceptiveAntiUXDarkPatternsLabWebsite } from "./implementations/HostileDeceptiveAntiUXDarkPatternsLabWebsite";
import { ChaoticBrutalismPostStructuralistWebsite } from "./implementations/ChaoticBrutalismPostStructuralistWebsite";
import { IntentionalUglyGrossAestheticsWebsite } from "./implementations/IntentionalUglyGrossAestheticsWebsite";
import { RawSemanticHtmlOnlyNakedWebsite } from "./implementations/RawSemanticHtmlOnlyNakedWebsite";
import { FracturedBrokenGridDeconstructionWebsite } from "./implementations/FracturedBrokenGridDeconstructionWebsite";
import { AsymmetricalDynamicEquilibriumEditorialWebsite } from "./implementations/AsymmetricalDynamicEquilibriumEditorialWebsite";
import { DisorientingVertigoOpticalIllusionWebsite } from "./implementations/DisorientingVertigoOpticalIllusionWebsite";
import { LayeredStrataOverlappingInterfaceWebsite } from "./implementations/LayeredStrataOverlappingInterfaceWebsite";
import { BloombergTerminalDenseInformationGridWebsite } from "./implementations/BloombergTerminalDenseInformationGridWebsite";
import { DavidCarsonExtremeTypographyZineWebsite } from "./implementations/DavidCarsonExtremeTypographyZineWebsite";
import { MonumentalGiganticOverscaledDisplayWebsite } from "./implementations/MonumentalGiganticOverscaledDisplayWebsite";
import { MicroscopicNanometerPrecisionInterfaceWebsite } from "./implementations/MicroscopicNanometerPrecisionInterfaceWebsite";
import { MonumentalBrutalistMegastructureWebsite } from "./implementations/MonumentalBrutalistMegastructureWebsite";
import { DeconstructedPostModernAnatomyWebsite } from "./implementations/DeconstructedPostModernAnatomyWebsite";
import { SpatialChaosHyperdimensionalGlitchWebsite } from "./implementations/SpatialChaosHyperdimensionalGlitchWebsite";
import { GenerativeAutonomousInteractiveArtCanvasWebsite } from "./implementations/GenerativeAutonomousInteractiveArtCanvasWebsite";
import { AvantGardeExperimentalEditorialMagazineWebsite } from "./implementations/AvantGardeExperimentalEditorialMagazineWebsite";
import { CinematicWidescreenFilmExperienceWebsite } from "./implementations/CinematicWidescreenFilmExperienceWebsite";
import { ImmersiveThreeDimensionalSpatialWebWebsite } from "./implementations/ImmersiveThreeDimensionalSpatialWebWebsite";
import { InternetNetArtHypermediaCollageWebsite } from "./implementations/InternetNetArtHypermediaCollageWebsite";
import { SolLeWittConceptualRuleBasedSystemWebsite } from "./implementations/SolLeWittConceptualRuleBasedSystemWebsite";
import { MagritteSurrealDreamlogicInterfaceWebsite } from "./implementations/MagritteSurrealDreamlogicInterfaceWebsite";
import { HypnagogicEtherealDreamscapesWebsite } from "./implementations/HypnagogicEtherealDreamscapesWebsite";
import { RorschachPsychologicalProjectionMatrixWebsite } from "./implementations/RorschachPsychologicalProjectionMatrixWebsite";
import { UncannyValleyHumanoidTuringTestWebsite } from "./implementations/UncannyValleyHumanoidTuringTestWebsite";
import { DadaistAbsurdistNonsenseEngineWebsite } from "./implementations/DadaistAbsurdistNonsenseEngineWebsite";
import { XenobiologyExtraterrestrialGlyphDecoderWebsite } from "./implementations/XenobiologyExtraterrestrialGlyphDecoderWebsite";
import { PostDigitalGlitchAnalogFusionWebsite } from "./implementations/PostDigitalGlitchAnalogFusionWebsite";
import { AntiCommercialUnbrandedCommonsWebsite } from "./implementations/AntiCommercialUnbrandedCommonsWebsite";
import { DesignTraditionsLivingCultureManifestoWebsite } from "./implementations/DesignTraditionsLivingCultureManifestoWebsite";
import { WabiSabiJapaneseMinimalismRefugeWebsite } from "./implementations/WabiSabiJapaneseMinimalismRefugeWebsite";
import { TokyoTypographyJapaneseEditorialMagazineWebsite } from "./implementations/TokyoTypographyJapaneseEditorialMagazineWebsite";
import { ShinkansenEngineeringJapaneseIndustrialWebsite } from "./implementations/ShinkansenEngineeringJapaneseIndustrialWebsite";
import { KaresansuiRockGardenJapaneseZenWebsite } from "./implementations/KaresansuiRockGardenJapaneseZenWebsite";
import { AkihabaraShinjukuTokyoNeonCyberWebsite } from "./implementations/AkihabaraShinjukuTokyoNeonCyberWebsite";
import { ScandinavianMinimalismWebsite } from "./implementations/ScandinavianMinimalismWebsite";
import { NordicEditorialWebsite } from "./implementations/NordicEditorialWebsite";
import { NordicOrganicHyggeBiophilicSanctuaryWebsite } from "./implementations/NordicOrganicHyggeBiophilicSanctuaryWebsite";
import { AegeanCoastMediterraneanSunlightWebsite } from "./implementations/AegeanCoastMediterraneanSunlightWebsite";
import { ContinentalEuropeanAvantGardeEditorialWebsite } from "./implementations/ContinentalEuropeanAvantGardeEditorialWebsite";
import { PalmSpringsAmericanMidCenturyModernistWebsite } from "./implementations/PalmSpringsAmericanMidCenturyModernistWebsite";
import { EamesEraMidCenturyModernAestheticWebsite } from "./implementations/EamesEraMidCenturyModernAestheticWebsite";
import { BaselGridSwissModernHelveticaTypographyWebsite } from "./implementations/BaselGridSwissModernHelveticaTypographyWebsite";
import { FleetStreetFleetLondonBritishEditorialWebsite } from "./implementations/FleetStreetFleetLondonBritishEditorialWebsite";
import { RiveGaucheParisianFrenchEditorialRevueWebsite } from "./implementations/RiveGaucheParisianFrenchEditorialRevueWebsite";
import { HaussmannianAtelierParisianBoutiqueWebsite } from "./implementations/HaussmannianAtelierParisianBoutiqueWebsite";
import { MilanoCastiglioniItalianModernDesignWebsite } from "./implementations/MilanoCastiglioniItalianModernDesignWebsite";
import { BraunRamsGermanFunctionalismWebsite } from "./implementations/BraunRamsGermanFunctionalismWebsite";
import { DeStijlTotalDesignDutchModernismWebsite } from "./implementations/DeStijlTotalDesignDutchModernismWebsite";
import { ConstructivistMonumentEasternEuropeanBrutalismWebsite } from "./implementations/ConstructivistMonumentEasternEuropeanBrutalismWebsite";
import { CaseStudyHouseCaliforniaModernLivingWebsite } from "./implementations/CaseStudyHouseCaliforniaModernLivingWebsite";
import { ManhattanBroadsheetNewYorkEditorialWebsite } from "./implementations/ManhattanBroadsheetNewYorkEditorialWebsite";
import { RoaringTwentiesArtDecoSpeakeasyWebsite } from "./implementations/RoaringTwentiesArtDecoSpeakeasyWebsite";
import { StreamlineModerneAerodynamic1930sWebsite } from "./implementations/StreamlineModerneAerodynamic1930sWebsite";
import { WarEffortBigBandNewsprint1940sWebsite } from "./implementations/WarEffortBigBandNewsprint1940sWebsite";
import { DinerAtomicBoomChrome1950sWebsite } from "./implementations/DinerAtomicBoomChrome1950sWebsite";
import { PsychedelicCarnabyStreet1960sModWebsite } from "./implementations/PsychedelicCarnabyStreet1960sModWebsite";
import { DiscoGrooveEarthTone1970sVinylWebsite } from "./implementations/DiscoGrooveEarthTone1970sVinylWebsite";
import { SynthwaveMemphisNeon1980sArcadeWebsite } from "./implementations/SynthwaveMemphisNeon1980sArcadeWebsite";
import { GrungeGeocitiesCDRom1990sWebWebsite } from "./implementations/GrungeGeocitiesCDRom1990sWebWebsite";
import { FrutigerAeroAquaGloss2000sOSWebsite } from "./implementations/FrutigerAeroAquaGloss2000sOSWebsite";
import { FlatDesignResponsiveCards2010sSaaSWebsite } from "./implementations/FlatDesignResponsiveCards2010sSaaSWebsite";
import { BentoGridSpatialAI2020sInterfaceWebsite } from "./implementations/BentoGridSpatialAI2020sInterfaceWebsite";
import { Retro50sWebsite } from "./implementations/Retro50sWebsite";
import { Retro60sWebsite } from "./implementations/Retro60sWebsite";
import { Retro70sWebsite } from "./implementations/Retro70sWebsite";
import { VaporwaveWebsite } from "./implementations/VaporwaveWebsite";
import { Retro90sWebsite } from "./implementations/Retro90sWebsite";
import { Y2K2Website } from "./implementations/Y2K2Website";
import { CyberY2KMetallicFuturismWebsite } from "./implementations/CyberY2KMetallicFuturismWebsite";
import { EarlyWebWebsite } from "./implementations/EarlyWebWebsite";
import { Web20Website } from "./implementations/Web20Website";
import { SpatialPervasivePostMobileComputingWebsite } from "./implementations/SpatialPervasivePostMobileComputingWebsite";
import { AiNativeWebsite } from "./implementations/AiNativeWebsite";
import { AutonomousCognitiveAINativeOperatingCanvasWebsite } from "./implementations/AutonomousCognitiveAINativeOperatingCanvasWebsite";
import { AgenticUIWebsite } from "./implementations/AgenticUIWebsite";
import { OnDemandSynthesizedGenerativeUIWebsite } from "./implementations/OnDemandSynthesizedGenerativeUIWebsite";
import { ZeroInterferenceAmbientCalmComputingWebsite } from "./implementations/ZeroInterferenceAmbientCalmComputingWebsite";
import { VisionProVolumetricSpatialComputingMeshWebsite } from "./implementations/VisionProVolumetricSpatialComputingMeshWebsite";
import { HolographicPhysicalOcclusionMixedRealityWebsite } from "./implementations/HolographicPhysicalOcclusionMixedRealityWebsite";
import { AcousticWaveformVoiceFirstInterfaceWebsite } from "./implementations/AcousticWaveformVoiceFirstInterfaceWebsite";
import { NaturalLanguageDiscourseConversationFirstWebsite } from "./implementations/NaturalLanguageDiscourseConversationFirstWebsite";
import { MultiAgentOrchestrationConsoleEngineWebsite } from "./implementations/MultiAgentOrchestrationConsoleEngineWebsite";
import { SymbioticCoPilotHumanAIHybridCockpitWebsite } from "./implementations/SymbioticCoPilotHumanAIHybridCockpitWebsite";
import { IndustrialSCADAMachineTelemetryInterfaceWebsite } from "./implementations/IndustrialSCADAMachineTelemetryInterfaceWebsite";
import { SelfHealingAutonomousClusterSupercomputerWebsite } from "./implementations/SelfHealingAutonomousClusterSupercomputerWebsite";
import { KinematicActuatorRoboticSwarmControlWebsite } from "./implementations/KinematicActuatorRoboticSwarmControlWebsite";
import { HapticNeuralDirectPostScreenInterfaceWebsite } from "./implementations/HapticNeuralDirectPostScreenInterfaceWebsite";
import { ZeroFrictionContextualInvisibleUIWebsite } from "./implementations/ZeroFrictionContextualInvisibleUIWebsite";
import { BiometricSituationalContextualUIWebsite } from "./implementations/BiometricSituationalContextualUIWebsite";
import { MorphingPolymorphicAdaptiveUIWebsite } from "./implementations/MorphingPolymorphicAdaptiveUIWebsite";
import { RealTimeStatechartReactiveDynamicUIWebsite } from "./implementations/RealTimeStatechartReactiveDynamicUIWebsite";
import { SelfEvolvingBiomorphicLivingInterfaceWebsite } from "./implementations/SelfEvolvingBiomorphicLivingInterfaceWebsite";
import { AlgorithmicTokenGenerativeDesignSystemWebsite } from "./implementations/AlgorithmicTokenGenerativeDesignSystemWebsite";

export interface ThemeComponentProps {
  isStandalone?: boolean;
}

export const THEME_REGISTRY: Record<string, React.ComponentType<ThemeComponentProps>> = {
  "minimalism": MinimalismThemeWebsite,
  "maximalism": MaximalismWebsite,
  "glassmorphism": GlassmorphismWebsite,
  "neumorphism": NeumorphismThemeWebsite,
  "skeuomorphism": SkeuomorphismWebsite,
  "flat-design": FlatDesignWebsite,
  "material-design": MaterialDesignWebsite,
  "fluent-design": FluentDesignWebsite,
  "claymorphism": ClaymorphismWebsite,
  "aurora-ui": AuroraUIWebsite,
  "soft-ui": SoftUIWebsite,
  "hard-ui": HardUIWebsite,
  "brutalism": BrutalismWebsite,
  "neo-brutalism": NeoBrutalismThemeWebsite,
  "new-skeuomorphism": NewSkeuomorphismWebsite,
  "organic-ui": OrganicUIWebsite,
  "geometric-ui": GeometricUIWebsite,
  "abstract-ui": AbstractUIWebsite,
  "experimental-ui": ExperimentalUIWebsite,
  "editorial-ui": EditorialUIWebsite,
  "modern-dark": ModernDarkWebsite,
  "modern-light": ModernLightWebsite,
  "modern-monochrome": ModernMonochromeWebsite,
  "modern-gradient": ModernGradientWebsite,
  "digital-luxury": DigitalLuxuryWebsite,
  "contemporary-minimal": ContemporaryMinimalWebsite,
  "premium-saas": PremiumSaaSWebsite,
  "clean-tech": CleanTechWebsite,
  "high-tech-minimal": HighTechMinimalWebsite,
  "futuristic-minimal": FuturisticMinimalWebsite,
  "digital-brutalism": BrutalistWebWebsite,
  "cyber-minimal": CyberMinimalWebsite,
  "modern-industrial": ModernIndustrialWebsite,
  "modern-editorial": ModernEditorialWebsite,
  "modern-corporate": ModernCorporateWebsite,
  "modern-luxury": ModernLuxuryWebsite,
  "modern-organic": ModernOrganicWebsite,
  "modern-geometric": ModernGeometricWebsite,
  "modern-experimental": ModernExperimentalWebsite,
  "modern-art-direction": ModernArtDirectionWebsite,
  "swiss-international": SwissThemeWebsite,
  "swiss-minimalism": SwissMinimalismWebsite,
  "international-typographic-style": InternationalTypographicStyleWebsite,
  "editorial-magazine": EditorialThemeWebsite,
  "newspaper": NewspaperWebsite,
  "newspaper-modern": NewspaperModernWebsite,
  "fashion-editorial": FashionEditorialWebsite,
  "luxury-editorial": LuxuryEditorialWebsite,
  "art-direction": ArtDirectionWebsite,
  "typography-first": TypographyFirstWebsite,
  "type-specimen": TypeSpecimenWebsite,
  "brutalist-typography": BrutalistPosterWebsite,
  "expressive-typography": ExpressiveTypographyWebsite,
  "oversized-typography": OversizedTypographyWebsite,
  "kinetic-typography": KineticTypographyWebsite,
  "serif-editorial": SerifEditorialWebsite,
  "sans-editorial": SansEditorialWebsite,
  "neo-editorial": NeoEditorialWebsite,
  "contemporary-publishing": ContemporaryPublishingWebsite,
  "bookish": BookishWebsite,
  "literary": LiteraryWebsite,
  "academic": AcademicPaperWebsite,
  "institutional-editorial": InstitutionalEditorialWebsite,
  "catalog": CatalogWebsite,
  "archive": ArchiveWebsite,
  "independent-magazine": IndependentMagazineWebsite,
  "zine": ZineWebsite,
  "art-journal": ArtJournalWebsite,
  "newspaper-column": NewspaperColumnWebsite,
  "poster-typography": PosterTypographyWebsite,
  "luxury": LuxuryThemeWebsite,
  "quiet-luxury": QuietLuxuryWebsite,
  "old-money": OldMoneyWebsite,
  "new-money": NewMoneyWebsite,
  "high-fashion": HighFashionWebsite,
  "haute-couture": HauteCoutureWebsite,
  "jewelry-luxury": JewelryLuxuryWebsite,
  "automotive-luxury": AutomotiveLuxuryWebsite,
  "hospitality-luxury": HospitalityLuxuryWebsite,
  "private-club": PrivateClubWebsite,
  "executive": ExecutiveWebsite,
  "prestige": PrestigeWebsite,
  "minimal-luxury": MinimalLuxuryWebsite,
  "dark-luxury": DarkLuxuryWebsite,
  "monochrome-luxury": MonochromeLuxuryWebsite,
  "gold-luxury": GoldLuxuryWebsite,
  "black-label": BlackLabelWebsite,
  "boutique": BoutiqueWebsite,
  "cosmetics-luxury": CosmeticsLuxuryWebsite,
  "architectural-luxury": ArchitecturalLuxuryWebsite,
  "industrial": IndustrialWebsite,
  "industrial-brutalism": IndustrialBrutalismWebsite,
  "utilitarian": UtilitarianWebsite,
  "functionalist": FunctionalistWebsite,
  "engineering": EngineeringWebsite,
  "technical": SonarWebsite,
  "workshop": WorkshopWebsite,
  "factory": FactoryWebsite,
  "machinery": MachineryWebsite,
  "construction": ConstructionWebsite,
  "blueprint": BlueprintWebsite,
  "infrastructure": InfrastructureWebsite,
  "utility-console": UtilityConsoleWebsite,
  "operator-interface": OperatorInterfaceWebsite,
  "control-room": ControlRoomWebsite,
  "military-utility": MilitaryUtilityWebsite,
  "field-equipment": FieldEquipmentWebsite,
  "aviation-instrument": CockpitWebsite,
  "mechanical": MechanicalWebsite,
  "industrial-dashboard": IndustrialDashboardWebsite,
  "terminal": TerminalThemeWebsite,
  "retro-terminal": RetroTerminalWebsite,
  "hacker-terminal": HackerTerminalWebsite,
  "unix": UnixWebsite,
  "command-line": CommandLineWebsite,
  "developer-console": DeveloperConsoleWebsite,
  "cybersecurity": CybersecurityWebsite,
  "cyberpunk": CyberpunkWebsite,
  "cyber-noir": CyberNoirWebsite,
  "cyber-minimal-2": CyberMinimal2Website,
  "matrix": MatrixWebsite,
  "digital-grid": DigitalGridWebsite,
  "data-grid": DataGridWebsite,
  "network-operations": NetworkOperationsWebsite,
  "soc-interface": SocInterfaceWebsite,
  "threat-intelligence": ThreatIntelligenceWebsite,
  "mission-control": MissionControlMainWebsite,
  "mainframe": MainframeWebsite,
  "crt": CRTWebsite,
  "monospace": MonospaceWebsite,
  "code-editor": CodeEditorWebsite,
  "developer-tooling": DeveloperToolingWebsite,
  "system-diagnostics": SystemDiagnosticsWebsite,
  "dark-command-center": DarkCommandCenterWebsite,
  "futuristic": FuturisticWebsite,
  "sci-fi": SciFiWebsite,
  "hard-sci-fi": HardSciFiWebsite,
  "spacecraft": SpacecraftWebsite,
  "space-station": SpaceStationWebsite,
  "mission-control-2": MissionControlWebsite,
  "starship": StarshipWebsite,
  "orbital": OrbitalWebsite,
  "solarpunk": SolarpunkWebsite,
  "post-human": PostHumanWebsite,
  "transhumanist": TranshumanistWebsite,
  "synthetic": SyntheticWebsite,
  "quantum": QuantumWebsite,
  "neural-interface": NeuralInterfaceWebsite,
  "ai-interface": AiInterfaceWebsite,
  "holographic": HolographicWebsite,
  "volumetric": VolumetricWebsite,
  "immersive": ImmersiveWebsite,
  "sci-fi-hud": SciFiHudWebsite,
  "deep-space": DeepSpaceWebsite,
  "retro-futurism": RetroFuturismWebsite,
  "future-industrial": FutureIndustrialWebsite,
  "future-luxury": FutureLuxuryWebsite,
  "future-minimalism": FutureMinimalismWebsite,
  "retro": RetroClassicWebsite,
  "vintage": VintageWebsite,
  "retro-futurism-2": RetroFuturism2Website,
  "y2k": Y2KWebsite,
  "frutiger-aero": FrutigerAeroWebsite,
  "frutiger-metro": FrutigerMetroWebsite,
  "web-1-0": Web10Website,
  "web-2-0": Web20ClassicWebsite,
  "old-internet": OldInternetWebsite,
  "windows-classic": WindowsClassicWebsite,
  "mac-os-classic": MacOsClassicWebsite,
  "90s-web": NinetiesWebWebsite,
  "2000s-web": TwoThousandsWebWebsite,
  "arcade": ArcadeWebsite,
  "crt-retro": CrtRetroWebsite,
  "pixel-ui": PixelUiWebsite,
  "8-bit": EightBitWebsite,
  "16-bit": SixteenBitWebsite,
  "16-bit-rpg": RetroRPGWebsite,
  "dos": DosWebsite,
  "vhs": VhsWebsite,
  "cassette": CassetteWebsite,
  "analog-digital": AnalogDigitalWebsite,
  "retro-console": RetroConsoleWebsite,
  "retro-computing": RetroComputingWebsite,
  "70s": SeventiesWebsite,
  "80s": EightiesWebsite,
  "90s": NinetiesWebsite,
  "2000s": TwoThousandsWebsite,
  "early-digital": EarlyDigitalWebsite,
  "pop-art": PopArtWebsite,
  "neo-pop": NeoPopWebsite,
  "memphis": MemphisWebsite,
  "postmodern": PostmodernWebsite,
  "deconstructivist": DeconstructivistWebsite,
  "collage": CollageWebsite,
  "scrapbook": ScrapbookWebsite,
  "sticker-bomb": StickerBombWebsite,
  "graffiti": GraffitiWebsite,
  "street-art": StreetArtWebsite,
  "comic-book": ComicBookWebsite,
  "graphic-novel": GraphicNovelWebsite,
  "magazine-pop": MagazinePopWebsite,
  "playful": PlayfulWebsite,
  "whimsical": WhimsicalWebsite,
  "quirky": QuirkyWebsite,
  "kitsch": KitschWebsite,
  "camp": CampWebsite,
  "eclectic": EclecticWebsite,
  "chaotic": ChaoticWebsite,
  "eclectic-maximalism": EclecticMaximalismWebsite,
  "expressionist": ExpressionistWebsite,
  "organic": OrganicNatureWebsite,
  "biophilic": BiophilicWebsite,
  "nature-inspired": NatureInspiredWebsite,
  "earthy": EarthyWebsite,
  "earth-tones": EarthTonesWebsite,
  "botanical": BotanicalWebsite,
  "floral": FloralWebsite,
  "forest": ForestWebsite,
  "desert": DesertWebsite,
  "oceanic": OceanicWebsite,
  "coastal": CoastalWebsite,
  "tropical": TropicalWebsite,
  "mountain": MountainWebsite,
  "zen": ZenWebsite,
  "meditative": MeditativeWebsite,
  "wellness": WellnessWebsite,
  "spa": SpaWebsite,
  "natural-luxury": NaturalLuxuryWebsite,
  "organic-minimalism": OrganicMinimalismWebsite,
  "soft-organic": SoftOrganicWebsite,
  "handcrafted": HandcraftedWebsite,
  "artisanal": ArtisanalWebsite,
  "architectural": ConcreteWebsite,
  "modernist-architecture": ModernistArchitectureWebsite,
  "bauhaus": BauhausWebsite,
  "international-style": InternationalStyleWebsite,
  "brutalist-architecture": BrutalistArchitectureWebsite,
  "postmodern-architecture": PostmodernArchitectureWebsite,
  "minimal-architecture": MinimalArchitectureWebsite,
  "japanese-minimalism": JapaneseMinimalismWebsite,
  "scandinavian": ScandinavianDesignWebsite,
  "industrial-architecture": IndustrialArchitectureWebsite,
  "parametric": ParametricWebsite,
  "modular-architecture": ModularArchitectureWebsite,
  "grid-architecture": GridArchitectureWebsite,
  "structural": StructuralWebsite,
  "spatial": SpatialWebsite,
  "gallery": GalleryWebsite,
  "museum": MuseumWebsite,
  "exhibition": ExhibitionWebsite,
  "interior-design": InteriorDesignWebsite,
  "urban-planning": UrbanPlanningWebsite,
  "blueprint-architecture": BlueprintArchitectureWebsite,
  "bauhaus-2": BauhausModernWebsite,
  "de-stijl": DeStijlWebsite,
  "constructivism": ConstructivismWebsite,
  "dada": DadaWebsite,
  "futurism": FuturismArtWebsite,
  "surrealism": SurrealismWebsite,
  "art-deco": ArtDecoWebsite,
  "art-nouveau": ArtNouveauWebsite,
  "international-typographic-style-2": InternationalTypographicStyle2Website,
  "swiss-style": SwissStyleWebsite,
  "memphis-2": Memphis2Website,
  "postmodernism": PostmodernismMovementWebsite,
  "modernism": ModernismMovementWebsite,
  "minimalism-2": MinimalismArtWebsite,
  "expressionism": ExpressionismMovementWebsite,
  "constructivist": ConstructivistArtWebsite,
  "avant-garde": AvantGardeWebsite,
  "neo-modernism": NeoModernismWebsite,
  "new-wave": NewWaveTypographyWebsite,
  "punk-design": PunkDesignWebsite,
  "grunge-design": GrungeDesignWebsite,
  "fashion": FashionHouseWebsite,
  "runway": RunwayCoutureWebsite,
  "editorial-fashion": EditorialFashionWebsite,
  "beauty": BeautyWebsite,
  "cosmetics": CosmeticsWebsite,
  "perfume": PerfumeWebsite,
  "luxury-beauty": LuxuryBeautyWebsite,
  "minimal-beauty": MinimalBeautyWebsite,
  "clinical-beauty": ClinicalBeautyWebsite,
  "high-fashion-2": HighFashion2Website,
  "streetwear": StreetwearWebsite,
  "athleisure": AthleisureWebsite,
  "avant-garde-fashion": AvantGardeFashionWebsite,
  "monochrome-fashion": MonochromeFashionWebsite,
  "soft-fashion": SoftFashionWebsite,
  "dark-fashion": DarkFashionWebsite,
  "gaming": GamingThemeNewWebsite,
  "esports": EsportsWebsite,
  "rpg": RpgWebsite,
  "fantasy-rpg": FantasyRpgWebsite,
  "sci-fi-rpg": SciFiRpgWebsite,
  "mmo": MmoWebsite,
  "strategy": StrategyWebsite,
  "tactical": TacticalWebsite,
  "arcade-2": Arcade2Website,
  "dungeon": DungeonCrawlerWebsite,
  "inventory-ui": InventoryUiWebsite,
  "quest-ui": QuestUiWebsite,
  "character-sheet": CharacterSheetWebsite,
  "game-hud": GameHudWebsite,
  "achievement": AchievementWebsite,
  "loot-collectible": LootCollectibleWebsite,
  "fantasy": ClassicFantasyWebsite,
  "dark-fantasy": DarkFantasyLoreWebsite,
  "high-fantasy": HighFantasyKingdomWebsite,
  "post-apocalyptic": PostApocalypticWebsite,
  "horror-game": HorrorGameWebsite,
  "survival": SurvivalCraftWebsite,
  "steampunk": SteampunkWebsite,
  "dieselpunk": DieselpunkWebsite,
  "pure-black": PureBlackWebsite,
  "oled-black": OledBlackWebsite,
  "midnight": MidnightDeepWebsite,
  "charcoal": CharcoalWebsite,
  "graphite": GraphiteStudioWebsite,
  "obsidian": ObsidianVolcanicWebsite,
  "noir": FilmNoirCinemaWebsite,
  "dark-editorial": DarkEditorialModeWebsite,
  "dark-luxury-2": DarkLuxury2Website,
  "dark-minimal": DarkMinimalWebWebsite,
  "dark-glass": DarkGlassWebsite,
  "dark-industrial": DarkIndustrialPlantWebsite,
  "dark-cyber": DarkCyberWebsite,
  "dark-academia": DarkAcademiaLibraryWebsite,
  "dark-fantasy-2": DarkFantasyGrimoireWebsite,
  "dark-art": DarkArtGalleryWebsite,
  "dark-tech": DarkTechTerminalWebsite,
  "dark-corporate": DarkCorporateConsortiumWebsite,
  "nightclub": NightclubBerlinWebsite,
  "shadow": ShadowSilhouettesWebsite,
  "black-white": BlackAndWhitePhotographyWebsite,
  "pure-white": PureWhiteMinimalWebsite,
  "off-white": OffWhiteSneakerWebsite,
  "paper": PaperWebsite,
  "ivory": IvoryPianoAtelierWebsite,
  "cream": CreamPastryAtelierWebsite,
  "warm-white": WarmWhiteStudioWebsite,
  "cool-white": CoolWhiteNordicWebsite,
  "soft-light": SoftLightDiffusionWebsite,
  "light-minimal": LightMinimalWebWebsite,
  "light-editorial": LightEditorialMagWebsite,
  "light-luxury": LightLuxuryVillaWebsite,
  "light-glass": LightGlassFrostWebsite,
  "paper-ui": PaperUIWebsite,
  "bright-tech": BrightTechHardwareWebsite,
  "airy": AiryBreezeWebsite,
  "clean-white": CleanWhiteHygieneWebsite,
  "high-key": HighKeyStudioWebsite,
  "paper-2": PaperFoldWebsite,
  "paper-cut": OrigamiWebsite,
  "notebook": AntiqueWebsite,
  "sketchbook": MoleskineSketchbookWebsite,
  "journal": LeatherJournalWebsite,
  "handwritten": HandwrittenLetterWebsite,
  "hand-drawn": HandDrawnIllustrationWebsite,
  "doodle": DoodleNotebookWebsite,
  "ink": SumieInkWashWebsite,
  "watercolor": WatercolorBotanicalWebsite,
  "printmaking": PrintmakingStudioWebsite,
  "risograph": RisographWebsite,
  "screen-print": ScreenPrintSerigraphyWebsite,
  "letterpress": LetterpressAtelierWebsite,
  "woodblock": WoodblockMokuHangaWebsite,
  "collage-paper": CollagePaperTornWebsite,
  "craft": CraftMakerWorkshopWebsite,
  "stationery": StationeryDeskAtelierWebsite,
  "blueprint-paper": CyanotypeBlueprintWebsite,
  "parchment": MedievalParchmentCodexWebsite,
  "receipt": ThermalReceiptPrintWebsite,
  "ticket": VintageTicketStubWebsite,
  "poster": SwissPosterGridWebsite,
  "chrome": ChromeMirrorWebsite,
  "liquid-chrome": LiquidChromeTypographyWebsite,
  "silver": SilversmithAtelierWebsite,
  "titanium": TitaniumAerospaceWebsite,
  "steel": StructuralSteelMillWebsite,
  "brushed-metal": BrushedMetalAudioWebsite,
  "copper": ArtisanalCopperCookwareWebsite,
  "bronze": BronzeSculptureFoundryWebsite,
  "gold": GoldBullionVaultWebsite,
  "rose-gold": RoseGoldHorologyWebsite,
  "iron": WroughtIronBlacksmithWebsite,
  "industrial-metal": IndustrialExpandedMetalWebsite,
  "polished-metal": PolishedMetalSculptureWebsite,
  "machined": CncMachinedBilletWebsite,
  "reflective": HighReflectiveSafetyWebsite,
  "iridescent": IridescentPearlWebsite,
  "neon": NeonSignWebsite,
  "neon-grid": SynthwaveNeonGridWebsite,
  "laser": LaserOpticsLabWebsite,
  "glow": PhosphorGlowWebsite,
  "luminous": LuminousRadianceWebsite,
  "bioluminescent": DeepSeaBioluminescenceWebsite,
  "electric": TeslaCoilDischargeWebsite,
  "uv": UvFluorescenceLabWebsite,
  "blacklight": BlacklightPosterRaveWebsite,
  "led": MatrixLedDisplayWebsite,
  "light-trails": LongExposureTrafficWebsite,
  "particle": QuantumParticleColliderWebsite,
  "energy-field": MagneticToroidFieldWebsite,
  "aurora": AuroraBorealisTromsoWebsite,
  "electric-gradient": ElectricGradientFlowWebsite,
  "cyber-glow": CyberGlowInterfaceWebsite,
  "radial-glow": RadialGlowOrbWebsite,
  "ambient-light": AmbientBacklightWebsite,
  "abstract": KandinskyAbstractCompositionsWebsite,
  "generative-art": GenerativeCanvasFlowWebsite,
  "procedural": ProceduralTerrainGenerationWebsite,
  "geometric-abstract": HardEdgeGeometricAbstractionWebsite,
  "liquid": LiquidHydrodynamicsWebsite,
  "fluid": FluidSimulationNavierStokesWebsite,
  "blob": OrganicMetaballBlobWebsite,
  "wave": SineWaveAcousticsWebsite,
  "ribbon": SilkRibbonGymnasticsWebsite,
  "mesh": Subdivision3dMeshWebsite,
  "noise": PerlinNoiseTextureWebsite,
  "grain": FilmGrainPhotographyWebsite,
  "glitch": GlitchArtWebsite,
  "distortion": CathodeRayTubeDistortionWebsite,
  "chromatic-aberration": PrismaticAberrationLensWebsite,
  "fractal": MandelbrotFractalZoomWebsite,
  "topographic": TopographicSurveyContourWebsite,
  "particle-field": PerlinNoiseWebsite,
  "wireframe": CadWireframeVectorWebsite,
  "gradient-mesh": IllustratorGradientMeshWebsite,
  "liquid-metal": LiquidMetalWebsite,
  "morphing": MetamorphicGeometryWebsite,
  "glitch-2": VhsTapeGlitchWebsite,
  "datamosh": AvcDatamoshIFrameWebsite,
  "corrupted": HexDumpCorruptedFileWebsite,
  "broken-ui": BrokenUiShatteredWebsite,
  "error-state": KernelPanicErrorStateWebsite,
  "system-failure": MeltdownSystemFailureWebsite,
  "digital-decay": BitRotDigitalDecayWebsite,
  "signal-interference": RfSignalInterferenceWebsite,
  "static": WhiteNoiseStaticTelevisionWebsite,
  "scanlines": ArcadeCrtScanlinesWebsite,
  "chromatic-shift": Anaglyph3dChromaticShiftWebsite,
  "pixel-sorting": AsdfPixelSortWebsite,
  "compression-artifact": JpegCompressionArtifactWebsite,
  "low-fidelity": LoFiCassetteTapeWebsite,
  "degraded-digital": DegradedDigitalMpegWebsite,
  "broken-typography": BrokenDeconstructedTypographyWebsite,
  "playful-2": PlayfulToyBlocksWebsite,
  "friendly": FriendlyWelcomingCommunityWebsite,
  "cute": KawaiiStationeryPetWebsite,
  "soft": SoftCloudUiWebsite,
  "colorful": ChromaticConfettiStudioWebsite,
  "bubble": BubblySoapBubbleWebsite,
  "toy": VintageTinToyRoboticsWebsite,
  "candy": ArtisanalCandyConfectioneryWebsite,
  "pastel": NordicPastelLivingWebsite,
  "sticker": DieCutVinylStickerPackWebsite,
  "illustrative": HandCraftedEditorialIllustrationWebsite,
  "mascot": BrandMascotCharacterStudioWebsite,
  "character-driven": CharacterDrivenGamingWebsite,
  "cartoon": VintageToonRubberhoseAnimationWebsite,
  "children-s-editorial": WonderSproutChildrensMagazineWebsite,
  "youthful": GenZStreetwearPopCultureWebsite,
  "fun-tech": PlayfulGadgetInventionLabWebsite,
  "consumer-app": HabitPetGamifiedAppWebsite,
  "social-app": VibeCircleSpatialSocialWebsite,
  "lifestyle": BotanicalApothecaryRitualsWebsite,
  "corporate": GlobalHorizonEnterpriseConsultingWebsite,
  "enterprise": CloudScaleEnterpriseInfrastructureWebsite,
  "institutional": SovereignWealthEndowmentWebsite,
  "consulting": BespokeManagementAdvisoryWebsite,
  "financial": QuantitativeAssetTerminalWebsite,
  "banking": PrivateWealthVaultBankingWebsite,
  "legal": AppellateJurisLawChambersWebsite,
  "government": CivicPublicServicePortalWebsite,
  "professional-services": CharteredActuarialAuditWebsite,
  "executive-2": ChiefExecutiveSuiteDeskWebsite,
  "b2b-saas": HyperScaleDevOpsPlatformWebsite,
  "enterprise-saas": EnterpriseScaleWorkflowEngineWebsite,
  "data-enterprise": DataLakehouseEnterprisePlatformWebsite,
  "operations": SupplyChainOperationsControlWebsite,
  "business-intelligence": ExecutiveBiAnalyticsHubWebsite,
  "analytics": RealTimeTelemetryAnalyticsWebsite,
  "productivity": FlowStateProductivityWorkspaceWebsite,
  "workflow": KanbanBpmWorkflowOrchestratorWebsite,
  "project-management": AgileSprintRoadmapMatrixWebsite,
  "developer-saas": ApiGatewayDeveloperPortalWebsite,
  "financial-terminal": FinancialTerminalWebsite,
  "trading": HighFrequencyTradingOrderBookWebsite,
  "bloomberg-style": AmberAmberOrangeMarketTerminalWebsite,
  "quantitative": StochasticQuantModelTerminalWebsite,
  "market-data": RealTimeMarketDataConsensusFeedWebsite,
  "crypto": CryptoWebsite,
  "web3": DeFiProtocolYieldVaultWebsite,
  "fintech": NeoBankingCardWalletFintechWebsite,
  "banking-2": CommercialCorporateTreasuryBankingWebsite,
  "accounting": AccountingWebsite,
  "portfolio": MultiAssetFamilyOfficePortfolioWebsite,
  "investment": VentureCapitalDealFlowPipelineWebsite,
  "risk-management": EnterpriseValueAtRiskVaRMonitorWebsite,
  "economic": MacroEconomicGlobalIndicatorForecastWebsite,
  "data-visualization": InteractiveD3HierarchicalDataVisualizerWebsite,
  "data-dense": DataDenseTelemetryGridWebsite,
  "scientific-dashboard": AstrophysicsRadioTelescopeDashboardWebsite,
  "observability": OpenTelemetryDistributedTracerWebsite,
  "monitoring": InfrastructureHealthSentinelWebsite,
  "clinical": OncologyClinicalTrialProtocolWebsite,
  "medical": HospitalEmergencyTriageSystemWebsite,
  "healthcare": PreventativeHealthLongevityPortalWebsite,
  "pharmaceutical": BiopharmaceuticalFormulationLabWebsite,
  "laboratory": SpectroscopyMassSpectrometryLabWebsite,
  "scientific": HighEnergyParticleScientificLabWebsite,
  "research": ResearchInstituteObservatoryWebsite,
  "biotech": CRISPRGeneticsBiotechWebsite,
  "genomics": GenomicSequencingPipelineWebsite,
  "microscopy": CryoElectronMicroscopyAtlasWebsite,
  "medical-instrument": SurgicalRoboticsTelemetryWebsite,
  "hospital": MultiCampusHospitalNetworkWebsite,
  "diagnostics": MolecularPathologyDiagnosticsWebsite,
  "clinical-dashboard": ClinicalDashboardWebsite,
  "scientific-visualization": VolumetricScientificVisualizerWebsite,
  "bioinformatics": BioinformaticsPhylogenyPipelineWebsite,
  "neural-brain": NeuralBrainConnectomeWebsite,
  "molecular": MolecularDynamicsSimulationWebsite,
  "academic-2": ScholarlyFacultySymposiumWebsite,
  "university": CollegiateUniversityCampusWebsite,
  "research-2": InterdisciplinaryResearchLabWebsite,
  "library": BibliothecaManuscriptArchiveWebsite,
  "knowledge-base": EnterpriseKnowledgeBaseHubWebsite,
  "documentation": DeveloperApiDocPortalWebsite,
  "textbook": InteractiveDigitalTextbookWebsite,
  "learning-platform": AdaptiveLearningPlatformWebsite,
  "online-course": MasterClassOnlineCourseWebsite,
  "study": PomodoroFocusedStudySpaceWebsite,
  "flashcard": SpacedRepetitionFlashcardDeckWebsite,
  "scholarly": PeerReviewedScholarlyJournalWebsite,
  "scientific-publishing": OpenAccessPreprintPublishingWebsite,
  "educational-editorial": EducationalEssayReviewMagazineWebsite,
  "lecture": UniversityAuditoriumLectureHallWebsite,
  "reference": UniversalEncyclopediaReferenceWebsite,
  "travel-editorial": WanderlustTravelEditorialMagazineWebsite,
  "travel-journal": ExpeditionLogTravelJournalWebsite,
  "map": MapWebsite,
  "cartographic": TopographicCartographicSurveyWebsite,
  "atlas": GlobalThematicAtlasWebsite,
  "expedition": AntarcticPolarExpeditionWebsite,
  "adventure": AlpineMountaineeringSummitWebsite,
  "road-trip": PacificCoastHighwayRoadTripWebsite,
  "outdoor": BackcountryWildernessOutfitterWebsite,
  "national-park": YosemiteNationalParkSanctuaryWebsite,
  "urban-explorer": BrutalistSubterraneanUrbanExplorerWebsite,
  "hospitality": GrandConciergeBespokeHospitalityWebsite,
  "hotel": BoutiqueArtDecoHotelWebsite,
  "resort": OverwaterBungalowTropicalResortWebsite,
  "airline": GlobalAirwaysFlightBookingWebsite,
  "aviation": AvionicsFlightDeckAviationWebsite,
  "maritime": TransatlanticMaritimeVesselWebsite,
  "navigation": InertialWaypointNavigationWebsite,
  "geospatial": GeospatialSatelliteEarthEngineWebsite,
  "restaurant": MichelinTastingMenuRestaurantWebsite,
  "fine-dining": FineDiningWebsite,
  "cafe": ArtisanalSpecialtyCoffeeRoastersWebsite,
  "bakery": ArtisanSourdoughPatisserieWebsite,
  "food-magazine": GastronomiqueCulinaryMagazineWebsite,
  "recipe": CulinaryRecipeStudioWebsite,
  "culinary": CulinaryAcademyTechniquesWebsite,
  "gourmet": GourmetEpicureanPantryWebsite,
  "organic-food": BiodynamicOrganicMarketWebsite,
  "farm-to-table": PastoralFarmToTableBistroWebsite,
  "hospitality-2": HeritageBoutiqueAubergeWebsite,
  "bar-lounge": SpeakeasyMixologyCocktailLoungeWebsite,
  "coffee": CoffeeWebsite,
  "wine-editorial": GrandCruTerroirWineEditorialWebsite,
  "luxury-hospitality": PrivateEstateChaletSanctuaryWebsite,
  "street-food": NightMarketStreetFoodCollectiveWebsite,
  "indie-web": IndieWebPersonalDigitalGardenWebsite,
  "web-experimentalist": WebExperimentalistBrutalistPlaygroundWebsite,
  "digital-art-gallery": GenerativeDigitalArtGalleryWebsite,
  "internet-core": InternetCoreNostalgiaCyberspaceWebsite,
  "neo-web": NeoWebHyperdimensionalPortalWebsite,
  "creative-coding": CreativeCodingAlgorithmicCanvasWebsite,
  "design-studio": AvantGardeDesignStudioWebsite,
  "creative-agency": BespokeCreativeAgencyRosterWebsite,
  "portfolio-2": MultiDisciplinaryPortfolioShowcaseWebsite,
  "personal-brand": ExecutivePersonalBrandAdvisoryWebsite,
  "creator-economy": CreatorEconomyMonetizationEngineWebsite,
  "music-artist": ExperimentalElectronicMusicArtistWebsite,
  "film": CinemathequeIndependentFilmArchiveWebsite,
  "photography": MediumFormatEditorialPhotographyWebsite,
  "digital-museum": VirtualAntiquitiesDigitalMuseumWebsite,
  "online-archive": SovereignMediaOnlineArchiveWebsite,
  "hud": TacticalAviationHeadsUpDisplayWebsite,
  "control-panel": IndustrialSubstationScadaControlPanelWebsite,
  "dashboard": RealTimeTelemetryMissionDashboardWebsite,
  "command-center": GlobalEmergencyOperationsCommandCenterWebsite,
  "instrument-panel": AerospaceAvionicsInstrumentPanelWebsite,
  "monitoring-system": SyntheticInfrastructureMonitoringSystemWebsite,
  "ticketing": EventHorizonTicketingBoxOfficeWebsite,
  "pos": ArtisanRetailPointOfSaleTerminalWebsite,
  "inventory": OmniWarehouseLogisticsInventoryWebsite,
  "map-interface": MapInterfaceWebsite,
  "timeline-interface": InteractiveChronologicalTimelineExplorerWebsite,
  "calendar-interface": ExecutiveSchedulingCalendarMatrixWebsite,
  "spreadsheet": SpreadsheetWebsite,
  "kanban": KanbanWebsite,
  "file-manager": CloudStorageDriveFileManagerWebsite,
  "explorer": SpatialDataTopologyExplorerWebsite,
  "messaging": EncryptedP2PMessagingNetworkWebsite,
  "chat": RealTimeStreamChatInterfaceWebsite,
  "social-feed": AlgorithmicCurationSocialFeedWebsite,
  "forum": TechnicalArchitectureDiscourseForumWebsite,
  "wiki": CollaborativeEncyclopedicKnowledgeWikiWebsite,
  "knowledge-graph": SemanticOntologyKnowledgeGraphWebsite,
  "node-graph": VisualShaderDataflowNodeGraphWebsite,
  "canvas": InfiniteCollaborativeDesignCanvasWebsite,
  "whiteboard": RealtimeTeamSpatialWhiteboardWebsite,
  "diagrammatic": SystemsEngineeringDiagrammaticEngineWebsite,
  "flowchart": StatechartBusinessLogicFlowchartWebsite,
  "data-grid-2": HighPerformanceVirtualDataGridWebsite,
  "command-palette": UniversalOmniSearchCommandPaletteWebsite,
  "these-should-exist-specifically-so-the-library-doesn-t-become-another-collection-of-interchangeable-saas-designs": ManifestoAntiSaaSCollectionManifestoWebsite,
  "anti-design": SubversiveAntiDesignCounterCultureWebsite,
  "anti-ux": HostileDeceptiveAntiUXDarkPatternsLabWebsite,
  "chaotic-brutalism": ChaoticBrutalismPostStructuralistWebsite,
  "intentional-ugly": IntentionalUglyGrossAestheticsWebsite,
  "raw-html": RawSemanticHtmlOnlyNakedWebsite,
  "broken-grid": FracturedBrokenGridDeconstructionWebsite,
  "asymmetric": AsymmetricalDynamicEquilibriumEditorialWebsite,
  "disorienting": DisorientingVertigoOpticalIllusionWebsite,
  "overlapping": LayeredStrataOverlappingInterfaceWebsite,
  "dense-information": BloombergTerminalDenseInformationGridWebsite,
  "extreme-typography": DavidCarsonExtremeTypographyZineWebsite,
  "overscaled": MonumentalGiganticOverscaledDisplayWebsite,
  "microscopic": MicroscopicNanometerPrecisionInterfaceWebsite,
  "monumental": MonumentalBrutalistMegastructureWebsite,
  "deconstructed": DeconstructedPostModernAnatomyWebsite,
  "spatial-chaos": SpatialChaosHyperdimensionalGlitchWebsite,
  "interactive-art": GenerativeAutonomousInteractiveArtCanvasWebsite,
  "experimental-editorial": AvantGardeExperimentalEditorialMagazineWebsite,
  "cinematic": CinematicWidescreenFilmExperienceWebsite,
  "immersive-3d": ImmersiveThreeDimensionalSpatialWebWebsite,
  "web-art": InternetNetArtHypermediaCollageWebsite,
  "conceptual": SolLeWittConceptualRuleBasedSystemWebsite,
  "surreal-interface": MagritteSurrealDreamlogicInterfaceWebsite,
  "dreamlike": HypnagogicEtherealDreamscapesWebsite,
  "psychological": RorschachPsychologicalProjectionMatrixWebsite,
  "uncanny": UncannyValleyHumanoidTuringTestWebsite,
  "absurdist": DadaistAbsurdistNonsenseEngineWebsite,
  "alien": XenobiologyExtraterrestrialGlyphDecoderWebsite,
  "post-digital": PostDigitalGlitchAnalogFusionWebsite,
  "anti-commercial": AntiCommercialUnbrandedCommonsWebsite,
  "design-traditions": DesignTraditionsLivingCultureManifestoWebsite,
  "japanese-minimalism-2": WabiSabiJapaneseMinimalismRefugeWebsite,
  "japanese-editorial": TokyoTypographyJapaneseEditorialMagazineWebsite,
  "japanese-industrial": ShinkansenEngineeringJapaneseIndustrialWebsite,
  "japanese-zen": KaresansuiRockGardenJapaneseZenWebsite,
  "tokyo-neon": AkihabaraShinjukuTokyoNeonCyberWebsite,
  "scandinavian-minimalism": ScandinavianMinimalismWebsite,
  "nordic-editorial": NordicEditorialWebsite,
  "nordic-organic": NordicOrganicHyggeBiophilicSanctuaryWebsite,
  "mediterranean": AegeanCoastMediterraneanSunlightWebsite,
  "european-editorial": ContinentalEuropeanAvantGardeEditorialWebsite,
  "american-mid-century": PalmSpringsAmericanMidCenturyModernistWebsite,
  "mid-century-modern": EamesEraMidCenturyModernAestheticWebsite,
  "swiss-modern": BaselGridSwissModernHelveticaTypographyWebsite,
  "british-editorial": FleetStreetFleetLondonBritishEditorialWebsite,
  "french-editorial": RiveGaucheParisianFrenchEditorialRevueWebsite,
  "parisian": HaussmannianAtelierParisianBoutiqueWebsite,
  "italian-modern": MilanoCastiglioniItalianModernDesignWebsite,
  "german-functionalism": BraunRamsGermanFunctionalismWebsite,
  "dutch-modernism": DeStijlTotalDesignDutchModernismWebsite,
  "brutalist-eastern-european": ConstructivistMonumentEasternEuropeanBrutalismWebsite,
  "california-modern": CaseStudyHouseCaliforniaModernLivingWebsite,
  "new-york-editorial": ManhattanBroadsheetNewYorkEditorialWebsite,
  "1920s": RoaringTwentiesArtDecoSpeakeasyWebsite,
  "1930s": StreamlineModerneAerodynamic1930sWebsite,
  "1940s": WarEffortBigBandNewsprint1940sWebsite,
  "1950s": DinerAtomicBoomChrome1950sWebsite,
  "1960s": PsychedelicCarnabyStreet1960sModWebsite,
  "1970s": DiscoGrooveEarthTone1970sVinylWebsite,
  "1980s": SynthwaveMemphisNeon1980sArcadeWebsite,
  "1990s": GrungeGeocitiesCDRom1990sWebWebsite,
  "2000s-2": FrutigerAeroAquaGloss2000sOSWebsite,
  "2010s": FlatDesignResponsiveCards2010sSaaSWebsite,
  "2020s": BentoGridSpatialAI2020sInterfaceWebsite,
  "retro-50s": Retro50sWebsite,
  "retro-60s": Retro60sWebsite,
  "retro-70s": Retro70sWebsite,
  "retro-80s": VaporwaveWebsite,
  "retro-90s": Retro90sWebsite,
  "y2k-2": Y2K2Website,
  "post-y2k": CyberY2KMetallicFuturismWebsite,
  "early-web": EarlyWebWebsite,
  "web-2-0-2": Web20Website,
  "post-mobile": SpatialPervasivePostMobileComputingWebsite,
  "ai-native": AiNativeWebsite,
  "ai-native-2": AutonomousCognitiveAINativeOperatingCanvasWebsite,
  "agentic-ui": AgenticUIWebsite,
  "generative-ui": OnDemandSynthesizedGenerativeUIWebsite,
  "ambient-computing": ZeroInterferenceAmbientCalmComputingWebsite,
  "spatial-computing": VisionProVolumetricSpatialComputingMeshWebsite,
  "mixed-reality": HolographicPhysicalOcclusionMixedRealityWebsite,
  "voice-first": AcousticWaveformVoiceFirstInterfaceWebsite,
  "conversation-first": NaturalLanguageDiscourseConversationFirstWebsite,
  "agent-console": MultiAgentOrchestrationConsoleEngineWebsite,
  "human-ai-hybrid": SymbioticCoPilotHumanAIHybridCockpitWebsite,
  "machine-interface": IndustrialSCADAMachineTelemetryInterfaceWebsite,
  "autonomous-system": SelfHealingAutonomousClusterSupercomputerWebsite,
  "robotic": KinematicActuatorRoboticSwarmControlWebsite,
  "post-screen": HapticNeuralDirectPostScreenInterfaceWebsite,
  "invisible-ui": ZeroFrictionContextualInvisibleUIWebsite,
  "contextual-ui": BiometricSituationalContextualUIWebsite,
  "adaptive-ui": MorphingPolymorphicAdaptiveUIWebsite,
  "dynamic-ui": RealTimeStatechartReactiveDynamicUIWebsite,
  "living-interface": SelfEvolvingBiomorphicLivingInterfaceWebsite,
  "generative-design-system": AlgorithmicTokenGenerativeDesignSystemWebsite,
};

export function getThemeComponent(slug: string): React.ComponentType<ThemeComponentProps> | null {
  return THEME_REGISTRY[slug] ?? null;
}
