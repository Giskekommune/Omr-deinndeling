var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.414000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KpArealformlOmrde_1 = new ol.format.GeoJSON();
var features_KpArealformlOmrde_1 = format_KpArealformlOmrde_1.readFeatures(json_KpArealformlOmrde_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpArealformlOmrde_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpArealformlOmrde_1.addFeatures(features_KpArealformlOmrde_1);
var lyr_KpArealformlOmrde_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpArealformlOmrde_1, 
                style: style_KpArealformlOmrde_1,
                popuplayertitle: 'KpArealformålOmråde',
                interactive: true,
    title: 'KpArealformålOmråde<br />\
    <img src="styles/legend/KpArealformlOmrde_1_0.png" /> 1110<br />\
    <img src="styles/legend/KpArealformlOmrde_1_1.png" /> 1120<br />\
    <img src="styles/legend/KpArealformlOmrde_1_2.png" /> 1130<br />\
    <img src="styles/legend/KpArealformlOmrde_1_3.png" /> 1150<br />\
    <img src="styles/legend/KpArealformlOmrde_1_4.png" /> 1160<br />\
    <img src="styles/legend/KpArealformlOmrde_1_5.png" /> 1170<br />\
    <img src="styles/legend/KpArealformlOmrde_1_6.png" /> 1200<br />\
    <img src="styles/legend/KpArealformlOmrde_1_7.png" /> 1300<br />\
    <img src="styles/legend/KpArealformlOmrde_1_8.png" /> 1400<br />\
    <img src="styles/legend/KpArealformlOmrde_1_9.png" /> 1500<br />\
    <img src="styles/legend/KpArealformlOmrde_1_10.png" /> 1600<br />\
    <img src="styles/legend/KpArealformlOmrde_1_11.png" /> 1700<br />\
    <img src="styles/legend/KpArealformlOmrde_1_12.png" /> 1800<br />\
    <img src="styles/legend/KpArealformlOmrde_1_13.png" /> 2001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_14.png" /> 2010<br />\
    <img src="styles/legend/KpArealformlOmrde_1_15.png" /> 2030<br />\
    <img src="styles/legend/KpArealformlOmrde_1_16.png" /> 2040<br />\
    <img src="styles/legend/KpArealformlOmrde_1_17.png" /> 2080<br />\
    <img src="styles/legend/KpArealformlOmrde_1_18.png" /> 3001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_19.png" /> 3020<br />\
    <img src="styles/legend/KpArealformlOmrde_1_20.png" /> 3030<br />\
    <img src="styles/legend/KpArealformlOmrde_1_21.png" /> 3040<br />\
    <img src="styles/legend/KpArealformlOmrde_1_22.png" /> 3050<br />\
    <img src="styles/legend/KpArealformlOmrde_1_23.png" /> 5001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_24.png" /> 5100<br />\
    <img src="styles/legend/KpArealformlOmrde_1_25.png" /> 6001<br />\
    <img src="styles/legend/KpArealformlOmrde_1_26.png" /> 6100<br />\
    <img src="styles/legend/KpArealformlOmrde_1_27.png" /> 6200<br />\
    <img src="styles/legend/KpArealformlOmrde_1_28.png" /> 6230<br />\
    <img src="styles/legend/KpArealformlOmrde_1_29.png" /> 6300<br />\
    <img src="styles/legend/KpArealformlOmrde_1_30.png" /> 6400<br />\
    <img src="styles/legend/KpArealformlOmrde_1_31.png" /> 6600<br />\
    <img src="styles/legend/KpArealformlOmrde_1_32.png" /> 6700<br />' });
var format_Omrdeinndeling_2 = new ol.format.GeoJSON();
var features_Omrdeinndeling_2 = format_Omrdeinndeling_2.readFeatures(json_Omrdeinndeling_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Omrdeinndeling_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Omrdeinndeling_2.addFeatures(features_Omrdeinndeling_2);
var lyr_Omrdeinndeling_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Omrdeinndeling_2, 
                style: style_Omrdeinndeling_2,
                popuplayertitle: 'Områdeinndeling',
                interactive: false,
    title: 'Områdeinndeling<br />\
    <img src="styles/legend/Omrdeinndeling_2_0.png" /> A - Veldig tett<br />\
    <img src="styles/legend/Omrdeinndeling_2_1.png" /> B - Tett<br />\
    <img src="styles/legend/Omrdeinndeling_2_2.png" /> C - Litt tett<br />' });
var format_Teiggrense_line_3 = new ol.format.GeoJSON();
var features_Teiggrense_line_3 = format_Teiggrense_line_3.readFeatures(json_Teiggrense_line_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Teiggrense_line_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Teiggrense_line_3.addFeatures(features_Teiggrense_line_3);
var lyr_Teiggrense_line_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Teiggrense_line_3, 
                style: style_Teiggrense_line_3,
                popuplayertitle: 'Teiggrense_line',
                interactive: false,
                title: '<img src="styles/legend/Teiggrense_line_3.png" /> Teiggrense_line'
            });
var lyr_kd_bygningerFKBBygningFKBBygningsmessigeanleggFKBSamferdselkd_veger_4 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://wms.geonorge.no/skwms1/wms.topograatone",
                              attributions: ' ',
                              params: {
                                "LAYERS": "kd_veger",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'kd_bygninger/FKB Bygning/FKB Bygningsmessige anlegg/FKB Samferdsel/kd_veger',
                            popuplayertitle: 'kd_bygninger/FKB Bygning/FKB Bygningsmessige anlegg/FKB Samferdsel/kd_veger',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_kd_bygningerFKBBygningFKBBygningsmessigeanleggFKBSamferdselkd_veger_4, 0]);
var group_Eigedombygningveg = new ol.layer.Group({
                                layers: [lyr_Teiggrense_line_3,lyr_kd_bygningerFKBBygningFKBBygningsmessigeanleggFKBSamferdselkd_veger_4,],
                                fold: 'close',
                                title: 'Eigedom/bygning/veg'});
var group_Innspelfr1gangshyring = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Innspel før 1 gangs høyring'});
var group_InnspelutsatttilJanuar2026 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Innspel utsatt til Januar 2026'});
var group_ResultatetterFormannskapsmte15122025 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Resultat etter Formannskapsmøte 15.12.2025'});
var group_Underarbeid = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Under arbeid'});
var group_Innspelfrhyring = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Innspel før høyring'});
var group_Bruktilayoutkanslettes = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Brukt i layout, kan slettes'});
var group_Verneomrderogutvalgtenaturtyper = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Verneområder og utvalgte naturtyper'});
var group_NaturmangfoldlovenkapVogVI = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Naturmangfoldloven kap. V og VI'});
var group_12Skredfare = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-2 Skredfare'});
var group_13Stormflo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-3 Stormflo'});
var group_Middelhyvann = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Middelhøyvann'});
var group_Stormfloutenklimapslag = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Stormflo uten klimapåslag'});
var group_Stormflomedklimapslag = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Stormflo med klimapåslag'});
var group_14Viktigenaturverdiar = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-4 Viktige naturverdiar'});
var group_15DrikkevasskjeldeAlnes = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '1-5 Drikkevasskjelde (Alnes)'});
var group_16LNFmedhgjordverdijordvernstrategi = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-6 LNF med høg jordverdi (jordvernstrategi)'});
var group_17Karbonrikeareal = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-7 Karbonrike areal'});
var group_18UtvalgteomsynssonerKPA18 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-8 Utvalgte omsynssoner KPA18'});
var group_18BandleggingssoneKPA43 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '1-8 Bandleggingssone (KPA 4.3)'});
var group_18GjennomfringssoneKPA44 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '1-8 Gjennomføringssone (KPA 4.4)'});
var group_Hgspentlinjer = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Høgspentlinjer'});
var group_21Tilkomstinfrastruktur = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-1 Tilkomst/infrastruktur'});
var group_22Kulturverdier = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-2 Kulturverdier'});
var group_WMS = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'WMS'});
var group_23Styogforureining = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2-3 Støy og forureining'});
var group_Punkt = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Punkt'});
var group_Linje = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Linje'});
var group_Planforfriluftslivetsferdselsrer = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Plan for friluftslivets ferdselsårer'});
var group_25Friluftsinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '2-5 Friluftsinteresser'});
var group_26NrhettiltenesterinklskuleskyssogPAKT = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '2-6 Nærhet til tenester (inkl. skuleskyss og PAKT)'});
var group_Snskredaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Snøskred aktsemd'});
var group_Kvikkleireaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kvikkleire aktsemd'});
var group_Steinsprangaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Steinsprang aktsemd'});
var group_Jordogflomskredaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Jord og flomskred aktsemd'});
var group_Flomaktsemd = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Flom aktsemd'});
var group_Stormflo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Stormflo'});
var group_Kvikkleire = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kvikkleire'});
var group_ROS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ROS'});
var group_Hotspotraudlistaartar = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Hotspot - raudlista artar'});
var group_KU = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'KU'});
var group_Barnasinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Barnas interesser'});
var group_Kulturverdier = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Kulturverdier'});
var group_Verneomrder = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Verneområder'});
var group_Naturtyper = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Naturtyper'});
var group_Arter = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Arter'});
var group_Akvakulturlokaliteter = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Akvakulturlokaliteter'});
var group_Gyteomrder = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Gyteområder'});
var group_Trafikkmengde = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Trafikkmengde'});
var group_Hovedledogbiled = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Hovedled og biled'});
var group_Friluftsinteresser = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Friluftsinteresser'});
var group_Landbruksinteresserjordvern = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Landbruksinteresser / jordvern'});
var group_KPA2018 = new ol.layer.Group({
                                layers: [lyr_KpArealformlOmrde_1,],
                                fold: 'close',
                                title: 'KPA 2018'});
var group_VidarefringavreguleringsplanKPA45 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Vidareføring av reguleringsplan (KPA 4.5)'});
var group_GjennomfringssoneKPA44 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Gjennomføringssone (KPA 4.4)'});
var group_BandleggingssoneKPA43 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bandleggingssone (KPA 4.3)'});
var group_SonemedsrlegeomsynKPA42 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Sone med særlege omsyn (KPA 4.2)'});
var group_FaresikringsogstysoneKPA41 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Fare-, sikrings- og støysone (KPA 4.1)'});
var group_100metersbeltet = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '100-metersbeltet'});
var group_Reguleringsplan = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Reguleringsplan'});
var group_Planvaskunderarbeidiannetprosjekt = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Planvask (under arbeid i annet prosjekt)'});
var group_Innhald = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Innhald'});
var group_Bakgrunnskart = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bakgrunnskart'});
var group_Openstreetmap = new ol.layer.Group({
                                layers: [lyr_OSMStandard_0,],
                                fold: 'close',
                                title: 'Open street map'});

lyr_OSMStandard_0.setVisible(true);lyr_KpArealformlOmrde_1.setVisible(false);lyr_Omrdeinndeling_2.setVisible(true);lyr_Teiggrense_line_3.setVisible(false);lyr_kd_bygningerFKBBygningFKBBygningsmessigeanleggFKBSamferdselkd_veger_4.setVisible(false);
var layersList = [group_Openstreetmap,group_KPA2018,lyr_Omrdeinndeling_2,group_Eigedombygningveg];
lyr_KpArealformlOmrde_1.set('fieldAliases', {'AREALST': 'AREALST', 'BESKRIVELS': 'BESKRIVELS', 'EIERFORM': 'EIERFORM', 'FØRSTEDIGI': 'FØRSTEDIGI', 'KPAREALFOR': 'KPAREALFOR', 'NASJONALAR': 'NASJONALAR', 'NASJONAL00': 'NASJONAL00', 'OMRNAVN': 'OMRNAVN', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'AREAL': 'AREAL', });
lyr_Omrdeinndeling_2.set('fieldAliases', {'id': 'id', 'A/B/C': 'A/B/C', 'Øy': 'Øy', 'Info forma': 'Info forma', });
lyr_Teiggrense_line_3.set('fieldAliases', {'OMTVISTET': 'OMTVISTET', 'FØLGER_TER': 'FØLGER_TER', 'HJELPELINJ': 'HJELPELINJ', 'ADM_GRENSE': 'ADM_GRENSE', 'KVALITET_M': 'KVALITET_M', 'KVALITET_N': 'KVALITET_N', 'DATAFANGST': 'DATAFANGST', 'INFORMASJO': 'INFORMASJO', 'GRENSE_ID': 'GRENSE_ID', 'TEIGGRENSE': 'TEIGGRENSE', 'TEIGGREN00': 'TEIGGREN00', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'LENGDE': 'LENGDE', });
lyr_KpArealformlOmrde_1.set('fieldImages', {'AREALST': 'TextEdit', 'BESKRIVELS': 'TextEdit', 'EIERFORM': 'TextEdit', 'FØRSTEDIGI': 'TextEdit', 'KPAREALFOR': 'TextEdit', 'NASJONALAR': 'TextEdit', 'NASJONAL00': 'TextEdit', 'OMRNAVN': 'TextEdit', 'fme_basena': 'TextEdit', 'fme_datase': 'TextEdit', 'AREAL': 'TextEdit', });
lyr_Omrdeinndeling_2.set('fieldImages', {'id': 'TextEdit', 'A/B/C': 'TextEdit', 'Øy': 'TextEdit', 'Info forma': 'TextEdit', });
lyr_Teiggrense_line_3.set('fieldImages', {'OMTVISTET': '', 'FØLGER_TER': '', 'HJELPELINJ': '', 'ADM_GRENSE': '', 'KVALITET_M': '', 'KVALITET_N': '', 'DATAFANGST': '', 'INFORMASJO': '', 'GRENSE_ID': '', 'TEIGGRENSE': '', 'TEIGGREN00': '', 'fme_basena': '', 'fme_datase': '', 'LENGDE': '', });
lyr_KpArealformlOmrde_1.set('fieldLabels', {'AREALST': 'header label - visible with data', 'BESKRIVELS': 'header label - visible with data', 'EIERFORM': 'header label - visible with data', 'FØRSTEDIGI': 'header label - visible with data', 'KPAREALFOR': 'header label - visible with data', 'NASJONALAR': 'header label - visible with data', 'NASJONAL00': 'header label - visible with data', 'OMRNAVN': 'header label - visible with data', 'fme_basena': 'header label - visible with data', 'fme_datase': 'header label - visible with data', 'AREAL': 'header label - visible with data', });
lyr_Omrdeinndeling_2.set('fieldLabels', {'id': 'no label', 'A/B/C': 'no label', 'Øy': 'no label', 'Info forma': 'no label', });
lyr_Teiggrense_line_3.set('fieldLabels', {'OMTVISTET': 'no label', 'FØLGER_TER': 'no label', 'HJELPELINJ': 'no label', 'ADM_GRENSE': 'no label', 'KVALITET_M': 'no label', 'KVALITET_N': 'no label', 'DATAFANGST': 'no label', 'INFORMASJO': 'no label', 'GRENSE_ID': 'no label', 'TEIGGRENSE': 'no label', 'TEIGGREN00': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'LENGDE': 'no label', });
lyr_Teiggrense_line_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});