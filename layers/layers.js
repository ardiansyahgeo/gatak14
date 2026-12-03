var wms_layers = [];

var format__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0 = new ol.format.GeoJSON();
var features__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0 = format__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.readFeatures(json__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.addFeatures(features__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0);
var lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0, 
                style: style__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0,
                popuplayertitle: "_3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0_0.png" /> Jalur Evakuasi Bencana<br />\
    <img src="styles/legend/_3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0_1.png" /> Jaringan Pejalan Kaki<br />'
        });
var format__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1 = format__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.readFeatures(json__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.addFeatures(features__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1);
var lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1, 
                style: style__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1,
                popuplayertitle: "_3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026",
                interactive: true,
    title: '_3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026<br />\
    <img src="styles/legend/_3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1_0.png" /> Tempat Evakuasi Sementara<br />'
        });
var format__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2 = new ol.format.GeoJSON();
var features__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2 = format__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.readFeatures(json__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.addFeatures(features__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2);
var lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2, 
                style: style__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2,
                popuplayertitle: "_3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026",
                interactive: true,
                title: '<img src="styles/legend/_3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.png" /> _3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026'
            });
var group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN = new ol.layer.Group({
                                layers: [lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG SISTEM PUSAT PELAYANAN"});
var group_RENCANASTRUKTURRUANGPRASARANALAIN = new ol.layer.Group({
                                layers: [lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0,lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1,],
                                fold: "open",
                                title: "RENCANA STRUKTUR RUANG PRASARANA LAIN"});

lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.setVisible(true);lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.setVisible(true);lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.setVisible(true);
var layersList = [group_RENCANASTRUKTURRUANGPRASARANALAIN,group_RENCANASTRUKTURRUANGSISTEMPUSATPELAYANAN];
lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', 'Shape_Length': 'Shape_Length', });
lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'ORDE01': 'Orde 1', 'ORDE02': 'Orde 2', 'JNSRSR': 'Jenis Rencana Struktur Ruang', 'STSJRN': 'Status Jaringan Infrastruktur', 'WADMPR': 'Wilayah Administrasi Provinsi', 'WADMKK': 'Wilayah Administrasi Kabupaten/Kota', 'REMARK': 'Catatan', 'SBDATA': 'Sumber Data', });
lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'REMARK': 'TextEdit', 'SBDATA': 'TextEdit', });
lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'ORDE01': 'ValueMap', 'ORDE02': 'ValueMap', 'JNSRSR': 'ValueMap', 'STSJRN': 'ValueMap', 'WADMPR': '', 'WADMKK': '', 'REMARK': '', 'SBDATA': '', });
lyr__3311_5RD_LN_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_0.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'Shape_Length': 'no label', });
lyr__3311_5RD_PT_SR_PRASARANALAIN_WPKECAMATANHGATAK_2026_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', });
lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'ORDE01': 'no label', 'ORDE02': 'no label', 'JNSRSR': 'no label', 'STSJRN': 'no label', 'WADMPR': 'no label', 'WADMKK': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', });
lyr__3311_5RD_PT_SR_PUSATPELAYANAN_WPKECAMATANHGATAK_2026_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});