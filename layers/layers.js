var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_water_scarcity_india_2024_2025_1 = new ol.format.GeoJSON();
var features_water_scarcity_india_2024_2025_1 = format_water_scarcity_india_2024_2025_1.readFeatures(json_water_scarcity_india_2024_2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_water_scarcity_india_2024_2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_water_scarcity_india_2024_2025_1.addFeatures(features_water_scarcity_india_2024_2025_1);
var lyr_water_scarcity_india_2024_2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_water_scarcity_india_2024_2025_1, 
                style: style_water_scarcity_india_2024_2025_1,
                popuplayertitle: 'water_scarcity_india_2024_2025',
                interactive: true,
                title: '<img src="styles/legend/water_scarcity_india_2024_2025_1.png" /> water_scarcity_india_2024_2025'
            });

lyr_OSMStandard_0.setVisible(true);lyr_water_scarcity_india_2024_2025_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_water_scarcity_india_2024_2025_1];
lyr_water_scarcity_india_2024_2025_1.set('fieldAliases', {'location_name': 'location_name', 'administrative_unit': 'administrative_unit', 'state': 'state', 'latitude': 'latitude', 'longitude': 'longitude', 'reason_of_water_scarcity': 'reason_of_water_scarcity', 'impact_of_water_scarcity': 'impact_of_water_scarcity', });
lyr_water_scarcity_india_2024_2025_1.set('fieldImages', {'location_name': '', 'administrative_unit': '', 'state': '', 'latitude': '', 'longitude': '', 'reason_of_water_scarcity': '', 'impact_of_water_scarcity': '', });
lyr_water_scarcity_india_2024_2025_1.set('fieldLabels', {'location_name': 'inline label - visible with data', 'administrative_unit': 'inline label - visible with data', 'state': 'inline label - visible with data', 'latitude': 'inline label - visible with data', 'longitude': 'inline label - visible with data', 'reason_of_water_scarcity': 'inline label - visible with data', 'impact_of_water_scarcity': 'inline label - visible with data', });
lyr_water_scarcity_india_2024_2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});