var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BOLIVIA_1 = new ol.format.GeoJSON();
var features_BOLIVIA_1 = format_BOLIVIA_1.readFeatures(json_BOLIVIA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BOLIVIA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOLIVIA_1.addFeatures(features_BOLIVIA_1);
var lyr_BOLIVIA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOLIVIA_1, 
                style: style_BOLIVIA_1,
                popuplayertitle: 'BOLIVIA',
                interactive: false,
                title: '<img src="styles/legend/BOLIVIA_1.png" /> BOLIVIA'
            });
var format_Surtidorescorredores_2 = new ol.format.GeoJSON();
var features_Surtidorescorredores_2 = format_Surtidorescorredores_2.readFeatures(json_Surtidorescorredores_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Surtidorescorredores_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Surtidorescorredores_2.addFeatures(features_Surtidorescorredores_2);
var lyr_Surtidorescorredores_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Surtidorescorredores_2, 
                style: style_Surtidorescorredores_2,
                popuplayertitle: 'Surtidores-corredores',
                interactive: true,
                title: '<img src="styles/legend/Surtidorescorredores_2.png" /> Surtidores-corredores'
            });
var format_PeajesyPesaje_3 = new ol.format.GeoJSON();
var jsonSource_PeajesyPesaje_3 = new ol.source.Vector({
    attributions: ' ',
    format: format_PeajesyPesaje_3
});var lyr_PeajesyPesaje_3 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_PeajesyPesaje_3, 
    style: style_PeajesyPesaje_3,
    interactive: true,
    title: 'Peajes y Pesaje'
});

function getPeajesyPesaje_3Json(geojson) {
    var features_PeajesyPesaje_3 = format_PeajesyPesaje_3.readFeatures(geojson);
    jsonSource_PeajesyPesaje_3.addFeatures(features_PeajesyPesaje_3);
}
var format_PARQUESINDUSTRIALES_4 = new ol.format.GeoJSON();
var features_PARQUESINDUSTRIALES_4 = format_PARQUESINDUSTRIALES_4.readFeatures(json_PARQUESINDUSTRIALES_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARQUESINDUSTRIALES_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARQUESINDUSTRIALES_4.addFeatures(features_PARQUESINDUSTRIALES_4);
var lyr_PARQUESINDUSTRIALES_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARQUESINDUSTRIALES_4, 
                style: style_PARQUESINDUSTRIALES_4,
                popuplayertitle: 'PARQUES INDUSTRIALES',
                interactive: true,
                title: '<img src="styles/legend/PARQUESINDUSTRIALES_4.png" /> PARQUES INDUSTRIALES'
            });
var format_ADUANASBOL_5 = new ol.format.GeoJSON();
var features_ADUANASBOL_5 = format_ADUANASBOL_5.readFeatures(json_ADUANASBOL_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADUANASBOL_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADUANASBOL_5.addFeatures(features_ADUANASBOL_5);
var lyr_ADUANASBOL_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADUANASBOL_5, 
                style: style_ADUANASBOL_5,
                popuplayertitle: 'ADUANAS BOL',
                interactive: true,
                title: '<img src="styles/legend/ADUANASBOL_5.png" /> ADUANAS BOL'
            });
var format_PuertosfluvialesBOL_6 = new ol.format.GeoJSON();
var jsonSource_PuertosfluvialesBOL_6 = new ol.source.Vector({
    attributions: ' ',
    format: format_PuertosfluvialesBOL_6
});var lyr_PuertosfluvialesBOL_6 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_PuertosfluvialesBOL_6, 
    style: style_PuertosfluvialesBOL_6,
    interactive: true,
    title: 'Puertos fluviales BOL'
});

function getPuertosfluvialesBOL_6Json(geojson) {
    var features_PuertosfluvialesBOL_6 = format_PuertosfluvialesBOL_6.readFeatures(geojson);
    jsonSource_PuertosfluvialesBOL_6.addFeatures(features_PuertosfluvialesBOL_6);
}
var format_ABC_RedVialFundamental2024_7 = new ol.format.GeoJSON();
var jsonSource_ABC_RedVialFundamental2024_7 = new ol.source.Vector({
    attributions: ' ',
    format: format_ABC_RedVialFundamental2024_7
});var lyr_ABC_RedVialFundamental2024_7 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_ABC_RedVialFundamental2024_7, 
    style: style_ABC_RedVialFundamental2024_7,
    interactive: true,
    title: 'ABC_Red Vial Fundamental 2024'
});

function getABC_RedVialFundamental2024_7Json(geojson) {
    var features_ABC_RedVialFundamental2024_7 = format_ABC_RedVialFundamental2024_7.readFeatures(geojson);
    jsonSource_ABC_RedVialFundamental2024_7.addFeatures(features_ABC_RedVialFundamental2024_7);
}
var format_CORREDORNORTESUR_8 = new ol.format.GeoJSON();
var features_CORREDORNORTESUR_8 = format_CORREDORNORTESUR_8.readFeatures(json_CORREDORNORTESUR_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CORREDORNORTESUR_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CORREDORNORTESUR_8.addFeatures(features_CORREDORNORTESUR_8);
var lyr_CORREDORNORTESUR_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CORREDORNORTESUR_8, 
                style: style_CORREDORNORTESUR_8,
                popuplayertitle: 'CORREDOR NORTE SUR',
                interactive: true,
                title: '<img src="styles/legend/CORREDORNORTESUR_8.png" /> CORREDOR NORTE SUR'
            });
var format_CORREDORSUR_9 = new ol.format.GeoJSON();
var features_CORREDORSUR_9 = format_CORREDORSUR_9.readFeatures(json_CORREDORSUR_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CORREDORSUR_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CORREDORSUR_9.addFeatures(features_CORREDORSUR_9);
var lyr_CORREDORSUR_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CORREDORSUR_9, 
                style: style_CORREDORSUR_9,
                popuplayertitle: 'CORREDOR  SUR',
                interactive: true,
                title: '<img src="styles/legend/CORREDORSUR_9.png" /> CORREDOR  SUR'
            });
var format_CORREDOROESTENORTE_10 = new ol.format.GeoJSON();
var features_CORREDOROESTENORTE_10 = format_CORREDOROESTENORTE_10.readFeatures(json_CORREDOROESTENORTE_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CORREDOROESTENORTE_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CORREDOROESTENORTE_10.addFeatures(features_CORREDOROESTENORTE_10);
var lyr_CORREDOROESTENORTE_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CORREDOROESTENORTE_10, 
                style: style_CORREDOROESTENORTE_10,
                popuplayertitle: 'CORREDOR OESTE NORTE',
                interactive: true,
                title: '<img src="styles/legend/CORREDOROESTENORTE_10.png" /> CORREDOR OESTE NORTE'
            });
var format_CORREDOROESTESUR_11 = new ol.format.GeoJSON();
var features_CORREDOROESTESUR_11 = format_CORREDOROESTESUR_11.readFeatures(json_CORREDOROESTESUR_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CORREDOROESTESUR_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CORREDOROESTESUR_11.addFeatures(features_CORREDOROESTESUR_11);
var lyr_CORREDOROESTESUR_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CORREDOROESTESUR_11, 
                style: style_CORREDOROESTESUR_11,
                popuplayertitle: 'CORREDOR OESTE SUR',
                interactive: true,
                title: '<img src="styles/legend/CORREDOROESTESUR_11.png" /> CORREDOR OESTE SUR'
            });
var format_CORREDORESTEOESTE_12 = new ol.format.GeoJSON();
var features_CORREDORESTEOESTE_12 = format_CORREDORESTEOESTE_12.readFeatures(json_CORREDORESTEOESTE_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CORREDORESTEOESTE_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CORREDORESTEOESTE_12.addFeatures(features_CORREDORESTEOESTE_12);
var lyr_CORREDORESTEOESTE_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CORREDORESTEOESTE_12, 
                style: style_CORREDORESTEOESTE_12,
                popuplayertitle: 'CORREDOR ESTE OESTE',
                interactive: true,
                title: '<img src="styles/legend/CORREDORESTEOESTE_12.png" /> CORREDOR ESTE OESTE'
            });
var format_viaferroBOLIVIA_13 = new ol.format.GeoJSON();
var jsonSource_viaferroBOLIVIA_13 = new ol.source.Vector({
    attributions: ' ',
    format: format_viaferroBOLIVIA_13
});var lyr_viaferroBOLIVIA_13 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_viaferroBOLIVIA_13, 
    style: style_viaferroBOLIVIA_13,
    interactive: true,
    title: 'viaferro BOLIVIA'
});

function getviaferroBOLIVIA_13Json(geojson) {
    var features_viaferroBOLIVIA_13 = format_viaferroBOLIVIA_13.readFeatures(geojson);
    jsonSource_viaferroBOLIVIA_13.addFeatures(features_viaferroBOLIVIA_13);
}
var format_EstacionesferrocarrilBOL_14 = new ol.format.GeoJSON();
var features_EstacionesferrocarrilBOL_14 = format_EstacionesferrocarrilBOL_14.readFeatures(json_EstacionesferrocarrilBOL_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EstacionesferrocarrilBOL_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstacionesferrocarrilBOL_14.addFeatures(features_EstacionesferrocarrilBOL_14);
var lyr_EstacionesferrocarrilBOL_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EstacionesferrocarrilBOL_14, 
                style: style_EstacionesferrocarrilBOL_14,
                popuplayertitle: 'Estaciones ferrocarril BOL',
                interactive: true,
                title: '<img src="styles/legend/EstacionesferrocarrilBOL_14.png" /> Estaciones ferrocarril BOL'
            });
var format_AEROPUERTOSBOLaeropuertos_bol_15 = new ol.format.GeoJSON();
var features_AEROPUERTOSBOLaeropuertos_bol_15 = format_AEROPUERTOSBOLaeropuertos_bol_15.readFeatures(json_AEROPUERTOSBOLaeropuertos_bol_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AEROPUERTOSBOLaeropuertos_bol_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AEROPUERTOSBOLaeropuertos_bol_15.addFeatures(features_AEROPUERTOSBOLaeropuertos_bol_15);
var lyr_AEROPUERTOSBOLaeropuertos_bol_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AEROPUERTOSBOLaeropuertos_bol_15, 
                style: style_AEROPUERTOSBOLaeropuertos_bol_15,
                popuplayertitle: 'AEROPUERTOS BOL — aeropuertos_bol',
                interactive: true,
                title: '<img src="styles/legend/AEROPUERTOSBOLaeropuertos_bol_15.png" /> AEROPUERTOS BOL — aeropuertos_bol'
            });
var group_AEROPUERTOS = new ol.layer.Group({
                                layers: [lyr_AEROPUERTOSBOLaeropuertos_bol_15,],
                                fold: 'open',
                                title: 'AEROPUERTOS'});
var group_FERROCARRIL = new ol.layer.Group({
                                layers: [lyr_viaferroBOLIVIA_13,lyr_EstacionesferrocarrilBOL_14,],
                                fold: 'open',
                                title: 'FERROCARRIL'});
var group_CORREDORESBOL = new ol.layer.Group({
                                layers: [lyr_ABC_RedVialFundamental2024_7,lyr_CORREDORNORTESUR_8,lyr_CORREDORSUR_9,lyr_CORREDOROESTENORTE_10,lyr_CORREDOROESTESUR_11,lyr_CORREDORESTEOESTE_12,],
                                fold: 'close',
                                title: 'CORREDORES BOL'});
var group_PLUVIAL = new ol.layer.Group({
                                layers: [lyr_PuertosfluvialesBOL_6,],
                                fold: 'open',
                                title: 'PLUVIAL'});
var group_PLATAFORMAS = new ol.layer.Group({
                                layers: [lyr_PARQUESINDUSTRIALES_4,lyr_ADUANASBOL_5,],
                                fold: 'open',
                                title: 'PLATAFORMAS'});
var group_SURTIDORESPEAJES = new ol.layer.Group({
                                layers: [lyr_Surtidorescorredores_2,lyr_PeajesyPesaje_3,],
                                fold: 'open',
                                title: 'SURTIDORES - PEAJES'});
var group_BOLIVIA = new ol.layer.Group({
                                layers: [lyr_BOLIVIA_1,],
                                fold: 'close',
                                title: 'BOLIVIA'});

lyr_OSMStandard_0.setVisible(true);lyr_BOLIVIA_1.setVisible(false);lyr_Surtidorescorredores_2.setVisible(true);lyr_PeajesyPesaje_3.setVisible(true);lyr_PARQUESINDUSTRIALES_4.setVisible(true);lyr_ADUANASBOL_5.setVisible(true);lyr_PuertosfluvialesBOL_6.setVisible(true);lyr_ABC_RedVialFundamental2024_7.setVisible(false);lyr_CORREDORNORTESUR_8.setVisible(true);lyr_CORREDORSUR_9.setVisible(true);lyr_CORREDOROESTENORTE_10.setVisible(true);lyr_CORREDOROESTESUR_11.setVisible(true);lyr_CORREDORESTEOESTE_12.setVisible(true);lyr_viaferroBOLIVIA_13.setVisible(true);lyr_EstacionesferrocarrilBOL_14.setVisible(true);lyr_AEROPUERTOSBOLaeropuertos_bol_15.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_BOLIVIA,group_SURTIDORESPEAJES,group_PLATAFORMAS,group_PLUVIAL,group_CORREDORESBOL,group_FERROCARRIL,group_AEROPUERTOS];
lyr_BOLIVIA_1.set('fieldAliases', {'GID_1': 'GID_1', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'NAME_1': 'NAME_1', 'VARNAME_1': 'VARNAME_1', 'NL_NAME_1': 'NL_NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'CC_1': 'CC_1', 'HASC_1': 'HASC_1', 'ISO_1': 'ISO_1', });
lyr_Surtidorescorredores_2.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'ogc_fid': 'ogc_fid', 'oid_': 'oid_', 'folderpath': 'folderpath', 'symbolid': 'symbolid', 'altmode': 'altmode', 'base': 'base', 'snippet': 'snippet', 'popupinfo': 'popupinfo', 'haslabel': 'haslabel', 'labelid': 'labelid', });
lyr_PeajesyPesaje_3.set('fieldAliases', {'name': 'name', 'ogc_fid': 'ogc_fid', 'layer': 'layer', 'estaciones': 'estaciones', 'departamen': 'departamen', 'ruta': 'ruta', 'norma_crea': 'norma_crea', 'convenio_a': 'convenio_a', 'nom_trans': 'nom_trans', 'inicio_ope': 'inicio_ope', 'Longitud': 'Longitud', 'Latitud': 'Latitud', });
lyr_PARQUESINDUSTRIALES_4.set('fieldAliases', {'acept': 'acept', 'LATITUD': 'LATITUD', 'LONGITUD': 'LONGITUD', });
lyr_ADUANASBOL_5.set('fieldAliases', {'Ruta': 'Ruta', 'Destino': 'Destino', 'Coordenada': 'Coordenada', 'Coordena_1': 'Coordena_1', 'Coord LLEG': 'Coord LLEG', 'Coord LL_1': 'Coord LL_1', 'Partida': 'Partida', 'Llegada': 'Llegada', 'Plazo (hor': 'Plazo (hor', 'Modalidad': 'Modalidad', });
lyr_PuertosfluvialesBOL_6.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'gml_id': 'gml_id', 'id': 'id', });
lyr_ABC_RedVialFundamental2024_7.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'ruta': 'ruta', 'rodadura': 'rodadura', 'tipo': 'tipo', 'depto': 'depto', 'de': 'de', 'a': 'a', 'longitud': 'longitud', });
lyr_CORREDORNORTESUR_8.set('fieldAliases', {'fid': 'fid', 'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', 'layer': 'layer', 'path': 'path', });
lyr_CORREDORSUR_9.set('fieldAliases', {'fid': 'fid', 'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', });
lyr_CORREDOROESTENORTE_10.set('fieldAliases', {'fid': 'fid', 'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', 'layer': 'layer', 'path': 'path', });
lyr_CORREDOROESTESUR_11.set('fieldAliases', {'fid': 'fid', 'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', 'layer': 'layer', 'path': 'path', });
lyr_CORREDORESTEOESTE_12.set('fieldAliases', {'fid': 'fid', 'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'FROM_ID': 'FROM_ID', 'TO_ID': 'TO_ID', 'layer': 'layer', 'path': 'path', });
lyr_viaferroBOLIVIA_13.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'gml_id': 'gml_id', 'id': 'id', 'tipo_red': 'tipo_red', });
lyr_EstacionesferrocarrilBOL_14.set('fieldAliases', {'fid': 'fid', 'ogc_fid': 'ogc_fid', 'idusco': 'idusco', 'acc': 'acc', 'nam': 'nam', 'ops': 'ops', 'tuc': 'tuc', 'zpp': 'zpp', 'acc_lbl': 'acc_lbl', 'ops_lbl': 'ops_lbl', 'tuc_lbl': 'tuc_lbl', 'zpp_lbl': 'zpp_lbl', });
lyr_AEROPUERTOSBOLaeropuertos_bol_15.set('fieldAliases', {'fid': 'fid', 'ogc_fid': 'ogc_fid', 'nro': 'nro', 'departamen': 'departamen', 'municipio': 'municipio', 'ciudad': 'ciudad', 'nombre_aer': 'nombre_aer', 'tipo_aerod': 'tipo_aerod', });
lyr_BOLIVIA_1.set('fieldImages', {'GID_1': '', 'GID_0': '', 'COUNTRY': '', 'NAME_1': '', 'VARNAME_1': '', 'NL_NAME_1': '', 'TYPE_1': '', 'ENGTYPE_1': '', 'CC_1': '', 'HASC_1': '', 'ISO_1': '', });
lyr_Surtidorescorredores_2.set('fieldImages', {'fid': '', 'name': '', 'ogc_fid': '', 'oid_': '', 'folderpath': '', 'symbolid': '', 'altmode': '', 'base': '', 'snippet': '', 'popupinfo': '', 'haslabel': '', 'labelid': '', });
lyr_PeajesyPesaje_3.set('fieldImages', {'name': '', 'ogc_fid': '', 'layer': '', 'estaciones': '', 'departamen': '', 'ruta': '', 'norma_crea': '', 'convenio_a': '', 'nom_trans': '', 'inicio_ope': '', 'Longitud': '', 'Latitud': '', });
lyr_PARQUESINDUSTRIALES_4.set('fieldImages', {'acept': '', 'LATITUD': '', 'LONGITUD': '', });
lyr_ADUANASBOL_5.set('fieldImages', {'Ruta': '', 'Destino': '', 'Coordenada': '', 'Coordena_1': '', 'Coord LLEG': '', 'Coord LL_1': '', 'Partida': '', 'Llegada': '', 'Plazo (hor': '', 'Modalidad': '', });
lyr_PuertosfluvialesBOL_6.set('fieldImages', {'ogc_fid': '', 'gml_id': '', 'id': '', });
lyr_ABC_RedVialFundamental2024_7.set('fieldImages', {'ogc_fid': '', 'ruta': '', 'rodadura': '', 'tipo': '', 'depto': '', 'de': '', 'a': '', 'longitud': '', });
lyr_CORREDORNORTESUR_8.set('fieldImages', {'fid': '', 'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', 'layer': '', 'path': '', });
lyr_CORREDORSUR_9.set('fieldImages', {'fid': '', 'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'FROM_ID': 'TextEdit', 'TO_ID': 'TextEdit', });
lyr_CORREDOROESTENORTE_10.set('fieldImages', {'fid': '', 'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', 'layer': '', 'path': '', });
lyr_CORREDOROESTESUR_11.set('fieldImages', {'fid': '', 'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', 'layer': '', 'path': '', });
lyr_CORREDORESTEOESTE_12.set('fieldImages', {'fid': '', 'DIST_KM': '', 'DURATION_H': '', 'PROFILE': '', 'PREF': '', 'OPTIONS': '', 'FROM_ID': '', 'TO_ID': '', 'layer': '', 'path': '', });
lyr_viaferroBOLIVIA_13.set('fieldImages', {'ogc_fid': '', 'gml_id': '', 'id': '', 'tipo_red': '', });
lyr_EstacionesferrocarrilBOL_14.set('fieldImages', {'fid': '', 'ogc_fid': '', 'idusco': '', 'acc': '', 'nam': '', 'ops': '', 'tuc': '', 'zpp': '', 'acc_lbl': '', 'ops_lbl': '', 'tuc_lbl': '', 'zpp_lbl': '', });
lyr_AEROPUERTOSBOLaeropuertos_bol_15.set('fieldImages', {'fid': '', 'ogc_fid': '', 'nro': '', 'departamen': '', 'municipio': '', 'ciudad': '', 'nombre_aer': '', 'tipo_aerod': '', });
lyr_BOLIVIA_1.set('fieldLabels', {'GID_1': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'NAME_1': 'no label', 'VARNAME_1': 'no label', 'NL_NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'CC_1': 'no label', 'HASC_1': 'no label', 'ISO_1': 'no label', });
lyr_Surtidorescorredores_2.set('fieldLabels', {'fid': 'no label', 'name': 'inline label - visible with data', 'ogc_fid': 'no label', 'oid_': 'no label', 'folderpath': 'no label', 'symbolid': 'no label', 'altmode': 'no label', 'base': 'no label', 'snippet': 'no label', 'popupinfo': 'inline label - visible with data', 'haslabel': 'no label', 'labelid': 'no label', });
lyr_PeajesyPesaje_3.set('fieldLabels', {'name': 'no label', 'ogc_fid': 'no label', 'layer': 'no label', 'estaciones': 'no label', 'departamen': 'no label', 'ruta': 'no label', 'norma_crea': 'no label', 'convenio_a': 'no label', 'nom_trans': 'no label', 'inicio_ope': 'no label', 'Longitud': 'no label', 'Latitud': 'no label', });
lyr_PARQUESINDUSTRIALES_4.set('fieldLabels', {'acept': 'inline label - visible with data', 'LATITUD': 'no label', 'LONGITUD': 'no label', });
lyr_ADUANASBOL_5.set('fieldLabels', {'Ruta': 'inline label - visible with data', 'Destino': 'inline label - visible with data', 'Coordenada': 'inline label - visible with data', 'Coordena_1': 'inline label - visible with data', 'Coord LLEG': 'inline label - visible with data', 'Coord LL_1': 'inline label - visible with data', 'Partida': 'inline label - visible with data', 'Llegada': 'inline label - visible with data', 'Plazo (hor': 'inline label - visible with data', 'Modalidad': 'inline label - visible with data', });
lyr_PuertosfluvialesBOL_6.set('fieldLabels', {'ogc_fid': 'no label', 'gml_id': 'inline label - visible with data', 'id': 'inline label - visible with data', });
lyr_ABC_RedVialFundamental2024_7.set('fieldLabels', {'ogc_fid': 'inline label - visible with data', 'ruta': 'inline label - visible with data', 'rodadura': 'inline label - visible with data', 'tipo': 'inline label - visible with data', 'depto': 'inline label - visible with data', 'de': 'inline label - visible with data', 'a': 'inline label - visible with data', 'longitud': 'inline label - visible with data', });
lyr_CORREDORNORTESUR_8.set('fieldLabels', {'fid': 'inline label - visible with data', 'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'inline label - visible with data', 'PREF': 'inline label - visible with data', 'OPTIONS': 'inline label - visible with data', 'FROM_ID': 'inline label - visible with data', 'TO_ID': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'inline label - visible with data', });
lyr_CORREDORSUR_9.set('fieldLabels', {'fid': 'inline label - visible with data', 'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'inline label - visible with data', 'PREF': 'inline label - visible with data', 'OPTIONS': 'inline label - visible with data', 'FROM_ID': 'inline label - visible with data', 'TO_ID': 'inline label - visible with data', });
lyr_CORREDOROESTENORTE_10.set('fieldLabels', {'fid': 'inline label - visible with data', 'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'inline label - visible with data', 'PREF': 'inline label - visible with data', 'OPTIONS': 'inline label - visible with data', 'FROM_ID': 'inline label - visible with data', 'TO_ID': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'inline label - visible with data', });
lyr_CORREDOROESTESUR_11.set('fieldLabels', {'fid': 'inline label - visible with data', 'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'inline label - visible with data', 'PREF': 'inline label - visible with data', 'OPTIONS': 'inline label - visible with data', 'FROM_ID': 'inline label - visible with data', 'TO_ID': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'inline label - visible with data', });
lyr_CORREDORESTEOESTE_12.set('fieldLabels', {'fid': 'inline label - visible with data', 'DIST_KM': 'inline label - visible with data', 'DURATION_H': 'inline label - visible with data', 'PROFILE': 'inline label - visible with data', 'PREF': 'inline label - visible with data', 'OPTIONS': 'inline label - visible with data', 'FROM_ID': 'inline label - visible with data', 'TO_ID': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'inline label - visible with data', });
lyr_viaferroBOLIVIA_13.set('fieldLabels', {'ogc_fid': 'no label', 'gml_id': 'inline label - visible with data', 'id': 'no label', 'tipo_red': 'inline label - visible with data', });
lyr_EstacionesferrocarrilBOL_14.set('fieldLabels', {'fid': 'inline label - visible with data', 'ogc_fid': 'no label', 'idusco': 'inline label - visible with data', 'acc': 'no label', 'nam': 'inline label - visible with data', 'ops': 'no label', 'tuc': 'no label', 'zpp': 'no label', 'acc_lbl': 'no label', 'ops_lbl': 'inline label - visible with data', 'tuc_lbl': 'no label', 'zpp_lbl': 'inline label - visible with data', });
lyr_AEROPUERTOSBOLaeropuertos_bol_15.set('fieldLabels', {'fid': 'no label', 'ogc_fid': 'no label', 'nro': 'no label', 'departamen': 'inline label - visible with data', 'municipio': 'inline label - visible with data', 'ciudad': 'inline label - visible with data', 'nombre_aer': 'inline label - visible with data', 'tipo_aerod': 'no label', });
lyr_AEROPUERTOSBOLaeropuertos_bol_15.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});