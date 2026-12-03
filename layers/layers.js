var wms_layers = [];


        var lyr_googleimagery_0 = new ol.layer.Tile({
            'title': 'google imagery',
            //'type': 'base',
            'opacity': 0.800000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1 = format__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.readFeatures(json__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.addFeatures(features__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1);
var lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1, 
                style: style__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1,
                popuplayertitle: "_3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1_0.png" /> Tempat Penampungan Sementara (TPS)<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1_1.png" /> Tempat Pengelolaan Sampah Reuse, Reduce, Recycle (TPS3R)<br />'
        });
var format__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2 = new ol.format.GeoJSON();
var features__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2 = format__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.readFeatures(json__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.addFeatures(features__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2);
var lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2, 
                style: style__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2,
                popuplayertitle: "_3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2_0.png" /> Jaringan Irigasi Primer<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2_1.png" /> Jaringan Irigasi Sekunder<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2_2.png" /> Jaringan Irigasi Tersier<br />'
        });
var format__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3 = format__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.readFeatures(json__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.addFeatures(features__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3);
var lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3, 
                style: style__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3,
                popuplayertitle: "_3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3_0.png" /> Pintu Air<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3_1.png" /> Prasarana Irigasi<br />'
        });
var format__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4 = format__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.readFeatures(json__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.addFeatures(features__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4);
var lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4, 
                style: style__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4,
                popuplayertitle: "_3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4_0.png" /> Kotak Pembagi<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4_1.png" /> Menara Base Transceiver Station (BTS)<br />'
        });
var format__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5 = new ol.format.GeoJSON();
var features__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5 = format__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.readFeatures(json__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.addFeatures(features__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5);
var lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5, 
                style: style__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5,
                popuplayertitle: "_3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5_0.png" /> <br />'
        });
var format__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6 = format__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.readFeatures(json__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.addFeatures(features__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6);
var lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6, 
                style: style__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6,
                popuplayertitle: "_3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6_0.png" /> IPAL Skala Kawasan Tertentu/Permukiman<br />'
        });
var format_BATASSWPDANBLOK_7 = new ol.format.GeoJSON();
var features_BATASSWPDANBLOK_7 = format_BATASSWPDANBLOK_7.readFeatures(json_BATASSWPDANBLOK_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASSWPDANBLOK_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASSWPDANBLOK_7.addFeatures(features_BATASSWPDANBLOK_7);
var lyr_BATASSWPDANBLOK_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASSWPDANBLOK_7, 
                style: style_BATASSWPDANBLOK_7,
                popuplayertitle: "BATAS SWP DAN BLOK",
                interactive: true,
                title: '<img src="styles/legend/BATASSWPDANBLOK_7.png" /> BATAS SWP DAN BLOK'
            });
var format_BATASDESA_8 = new ol.format.GeoJSON();
var features_BATASDESA_8 = format_BATASDESA_8.readFeatures(json_BATASDESA_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BATASDESA_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BATASDESA_8.addFeatures(features_BATASDESA_8);
var lyr_BATASDESA_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BATASDESA_8, 
                style: style_BATASDESA_8,
                popuplayertitle: "BATAS DESA",
                interactive: true,
                title: '<img src="styles/legend/BATASDESA_8.png" /> BATAS DESA'
            });
var group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3 = new ol.layer.Group({
                                layers: [lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5,lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG AIR LIMBAH DAN B3"});
var group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI = new ol.layer.Group({
                                layers: [lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG AIR TELEKOMUNIKASI"});
var group_RENCANASTRUKTURRUANGSUMBERDAYAAIR = new ol.layer.Group({
                                layers: [lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2,lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG SUMBER DAYA AIR"});
var group_RENCANASTRUKTURRUANGPERSAMPAHAN = new ol.layer.Group({
                                layers: [lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG PERSAMPAHAN"});

lyr_googleimagery_0.setVisible(true);lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.setVisible(false);lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.setVisible(false);lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.setVisible(false);lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.setVisible(false);lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.setVisible(false);lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.setVisible(false);lyr_BATASSWPDANBLOK_7.setVisible(true);lyr_BATASDESA_8.setVisible(true);
var layersList = [lyr_googleimagery_0,group_RENCANASTRUKTURRUANGPERSAMPAHAN,group_RENCANASTRUKTURRUANGSUMBERDAYAAIR,group_RENCANASTRUKTURRUANGAIRTELEKOMUNIKASI,group_RENCANASTRUKTURRUANGAIRLIMBAHDANB3,lyr_BATASSWPDANBLOK_7,lyr_BATASDESA_8];
lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr_BATASSWPDANBLOK_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SWP': 'SWP', 'BLOK': 'BLOK', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'KODSWP': 'KODSWP', 'KODBLK': 'KODBLK', });
lyr_BATASDESA_8.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'F_luas_ha': 'F_luas_ha', 'luas_ha': 'luas_ha', });
lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr_BATASSWPDANBLOK_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'SWP': 'TextEdit', 'BLOK': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'KODSWP': 'TextEdit', 'KODBLK': 'TextEdit', });
lyr_BATASDESA_8.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'F_luas_ha': 'TextEdit', 'luas_ha': 'TextEdit', });
lyr__3311_5RD_PT_SR_PERSAMPAHAN_WPKECAMATANHGATAK_2026_1.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr__3311_5RD_LN_SR_SDA_WPKECAMATANHGATAK_2026_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr__3311_5RD_PT_SR_SDA_WPKECAMATANHGATAK_2026_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr__3311_5RD_PT_SR_TELEKOMUNIKASI_WPKECAMATANHGATAK_2026_4.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr__3311_5RD_LN_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', 'Shape_Length': 'inline label - always visible', });
lyr__3311_5RD_PT_SR_AIRLIMBAHDANB3_WPKECAMATANHGATAK_2026_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ORDE01': 'inline label - always visible', 'ORDE02': 'inline label - always visible', 'JNSRSR': 'inline label - always visible', 'STSJRN': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SBDATA': 'inline label - always visible', });
lyr_BATASSWPDANBLOK_7.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SWP': 'inline label - always visible', 'BLOK': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'KODSWP': 'inline label - always visible', 'KODBLK': 'inline label - always visible', });
lyr_BATASDESA_8.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'F_luas_ha': 'inline label - always visible', 'luas_ha': 'inline label - always visible', });
lyr_BATASDESA_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});