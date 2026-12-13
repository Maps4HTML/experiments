This experiment can't be published because it relies on a locally-running geoserver on port 8080.  

The purpose is to validate the correct axis order semantics of both the client, which was fixed during cross-port-test development, and GeoServer MapML module, which has / had bugs specifically in how it handled WGS84. The GeoServer tests used a global setting that is not normally set, so while the tests passed, the axis order of WGS84 was not respected by
geoserver.  Added a test for the FORCE_AXIS_ORDER_HONORING is unset environment, which seems to match my running geoserver...