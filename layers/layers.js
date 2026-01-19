ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32630").setExtent([268331.513498, 844830.527454, 282648.214649, 858074.380076]);
var wms_layers = [];


        var lyr_EsriImagery_0 = new ol.layer.Tile({
            'title': 'Esri Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_quartier_1 = new ol.format.GeoJSON();
var features_quartier_1 = format_quartier_1.readFeatures(json_quartier_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_quartier_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_quartier_1.addFeatures(features_quartier_1);
var lyr_quartier_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_quartier_1, 
                style: style_quartier_1,
                popuplayertitle: 'quartier',
                interactive: true,
                title: '<img src="styles/legend/quartier_1.png" /> quartier'
            });
var format_parcelle_2 = new ol.format.GeoJSON();
var features_parcelle_2 = format_parcelle_2.readFeatures(json_parcelle_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32630'});
var jsonSource_parcelle_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parcelle_2.addFeatures(features_parcelle_2);
var lyr_parcelle_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parcelle_2, 
                style: style_parcelle_2,
                popuplayertitle: 'parcelle',
                interactive: true,
                title: '<img src="styles/legend/parcelle_2.png" /> parcelle'
            });

lyr_EsriImagery_0.setVisible(true);lyr_quartier_1.setVisible(true);lyr_parcelle_2.setVisible(true);
var layersList = [lyr_EsriImagery_0,lyr_quartier_1,lyr_parcelle_2];
lyr_quartier_1.set('fieldAliases', {'id_quartier': 'id_quartier', 'nom_quartier': 'nom_quartier', 'nbre_ecole': 'nbre_ecole', 'nbre_centre_de_sante': 'nbre_centre_de_sante', 'nbre_reserve': 'nbre_reserve', 'nbre_site_admin': 'nbre_site_admin', });
lyr_parcelle_2.set('fieldAliases', {'id_parcelle': 'id_parcelle', 'code_parcelle': 'code_parcelle', 'superficie': 'superficie', 'num_lot': 'num_lot', 'num_ilot': 'num_ilot', 'x_centroide': 'x_centroide', 'y_centroide': 'y_centroide', 'designation': 'designation', 'etat_mise_valeur': 'etat_mise_valeur', 'nbre_batiment': 'nbre_batiment', 'id_quartier_quartier': 'id_quartier_quartier', 'id_gestionnaire_gestionnaire': 'id_gestionnaire_gestionnaire', 'id_lotissement_lotissement': 'id_lotissement_lotissement', 'PHOTO': 'PHOTO', });
lyr_quartier_1.set('fieldImages', {'id_quartier': 'TextEdit', 'nom_quartier': 'TextEdit', 'nbre_ecole': 'Range', 'nbre_centre_de_sante': 'Range', 'nbre_reserve': 'Range', 'nbre_site_admin': 'Range', });
lyr_parcelle_2.set('fieldImages', {'id_parcelle': 'TextEdit', 'code_parcelle': 'TextEdit', 'superficie': 'TextEdit', 'num_lot': 'TextEdit', 'num_ilot': 'TextEdit', 'x_centroide': 'TextEdit', 'y_centroide': 'TextEdit', 'designation': 'TextEdit', 'etat_mise_valeur': 'TextEdit', 'nbre_batiment': 'Range', 'id_quartier_quartier': 'TextEdit', 'id_gestionnaire_gestionnaire': 'TextEdit', 'id_lotissement_lotissement': 'TextEdit', 'PHOTO': 'ExternalResource', });
lyr_quartier_1.set('fieldLabels', {'id_quartier': 'hidden field', 'nom_quartier': 'no label', 'nbre_ecole': 'inline label - visible with data', 'nbre_centre_de_sante': 'inline label - visible with data', 'nbre_reserve': 'inline label - visible with data', 'nbre_site_admin': 'inline label - visible with data', });
lyr_parcelle_2.set('fieldLabels', {'id_parcelle': 'header label - always visible', 'code_parcelle': 'hidden field', 'superficie': 'hidden field', 'num_lot': 'no label', 'num_ilot': 'header label - visible with data', 'x_centroide': 'inline label - visible with data', 'y_centroide': 'inline label - visible with data', 'designation': 'no label', 'etat_mise_valeur': 'no label', 'nbre_batiment': 'no label', 'id_quartier_quartier': 'no label', 'id_gestionnaire_gestionnaire': 'no label', 'id_lotissement_lotissement': 'no label', 'PHOTO': 'no label', });
lyr_parcelle_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});