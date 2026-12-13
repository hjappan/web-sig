var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors,<a href="https://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_klinik_0 = new ol.format.GeoJSON();
var features_klinik_0 = format_klinik_0.readFeatures(json_klinik_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_klinik_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_klinik_0.addFeatures(features_klinik_0);var lyr_klinik_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_klinik_0, 
                style: style_klinik_0,
    title: 'klinik<br />\
    <img src="styles/legend/klinik_0_0.png" /> rendah<br />\
    <img src="styles/legend/klinik_0_1.png" /> sedang<br />\
    <img src="styles/legend/klinik_0_2.png" /> tinggi<br />\
    <img src="styles/legend/klinik_0_3.png" /> sangat tinggi<br />'
        });var format_farmasi_1 = new ol.format.GeoJSON();
var features_farmasi_1 = format_farmasi_1.readFeatures(json_farmasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_farmasi_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_farmasi_1.addFeatures(features_farmasi_1);var lyr_farmasi_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_farmasi_1, 
                style: style_farmasi_1,
    title: 'farmasi<br />\
    <img src="styles/legend/farmasi_1_0.png" /> rendah<br />\
    <img src="styles/legend/farmasi_1_1.png" /> sedang<br />\
    <img src="styles/legend/farmasi_1_2.png" /> tinggi<br />\
    <img src="styles/legend/farmasi_1_3.png" /> sangat tinggi<br />'
        });var format_bidan_2 = new ol.format.GeoJSON();
var features_bidan_2 = format_bidan_2.readFeatures(json_bidan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bidan_2 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_bidan_2.addFeatures(features_bidan_2);var lyr_bidan_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_bidan_2, 
                style: style_bidan_2,
    title: 'bidan<br />\
    <img src="styles/legend/bidan_2_0.png" /> rendah<br />\
    <img src="styles/legend/bidan_2_1.png" /> sedang<br />\
    <img src="styles/legend/bidan_2_2.png" /> tinggi<br />\
    <img src="styles/legend/bidan_2_3.png" /> sangat tinggi<br />'
        });var format_perawat_3 = new ol.format.GeoJSON();
var features_perawat_3 = format_perawat_3.readFeatures(json_perawat_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_perawat_3 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_perawat_3.addFeatures(features_perawat_3);var lyr_perawat_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_perawat_3, 
                style: style_perawat_3,
    title: 'perawat<br />\
    <img src="styles/legend/perawat_3_0.png" /> rendah<br />\
    <img src="styles/legend/perawat_3_1.png" /> sedang<br />\
    <img src="styles/legend/perawat_3_2.png" /> tinggi<br />\
    <img src="styles/legend/perawat_3_3.png" /> sangat tinggi<br />'
        });var format_medis_4 = new ol.format.GeoJSON();
var features_medis_4 = format_medis_4.readFeatures(json_medis_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_medis_4 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_medis_4.addFeatures(features_medis_4);var lyr_medis_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_medis_4, 
                style: style_medis_4,
    title: 'medis<br />\
    <img src="styles/legend/medis_4_0.png" /> rendah<br />\
    <img src="styles/legend/medis_4_1.png" /> sedang<br />\
    <img src="styles/legend/medis_4_2.png" /> tinggi<br />\
    <img src="styles/legend/medis_4_3.png" /> sangat tinggi<br />'
        });var format_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5 = new ol.format.GeoJSON();
var features_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5 = format_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.readFeatures(json_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.addFeatures(features_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5);var lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5, 
                style: style_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5,
    title: '[LapakGIS.com]_BATAS_KECAMATAN_AR_EDISI_JULI_2026_<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_0.png" /> Batangan<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_1.png" /> Cluwak<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_2.png" /> Dukuhseti<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_3.png" /> Gabus<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_4.png" /> Gembong<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_5.png" /> Gunungwungkal<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_6.png" /> Jaken<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_7.png" /> Jakenan<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_8.png" /> Juwana<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_9.png" /> Kayen<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_10.png" /> Margorejo<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_11.png" /> Margoyoso<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_12.png" /> Pati<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_13.png" /> Pucakwangi<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_14.png" /> Sukolilo<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_15.png" /> Tambakromo<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_16.png" /> Tayu<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_17.png" /> Tlogowungu<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_18.png" /> Trangkil<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_19.png" /> Wedarijaksa<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5_20.png" /> Winong<br />'
        });

lyr_klinik_0.setVisible(true);lyr_farmasi_1.setVisible(true);lyr_bidan_2.setVisible(true);lyr_perawat_3.setVisible(true);lyr_medis_4.setVisible(true);lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.setVisible(true);
var layersList = [baseLayer,lyr_klinik_0,lyr_farmasi_1,lyr_bidan_2,lyr_perawat_3,lyr_medis_4,lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5];
lyr_klinik_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_farmasi_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_bidan_2.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_perawat_3.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_medis_4.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.set('fieldAliases', {'WADMKC': 'WADMKC', 'Medis': 'Medis', 'perawat': 'perawat', 'bidan': 'bidan', 'farmasi': 'farmasi', 'klinik': 'klinik', });
lyr_klinik_0.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_farmasi_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_bidan_2.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_perawat_3.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_medis_4.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.set('fieldImages', {'WADMKC': 'TextEdit', 'Medis': 'TextEdit', 'perawat': 'TextEdit', 'bidan': 'TextEdit', 'farmasi': 'TextEdit', 'klinik': 'TextEdit', });
lyr_klinik_0.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_farmasi_1.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_bidan_2.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_perawat_3.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_medis_4.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.set('fieldLabels', {'WADMKC': 'no label', 'Medis': 'no label', 'perawat': 'no label', 'bidan': 'no label', 'farmasi': 'no label', 'klinik': 'no label', });
lyr_LapakGIScom_BATAS_KECAMATAN_AR_EDISI_JULI_2026__5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});