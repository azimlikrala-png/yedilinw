package net.yedili.auth;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

/** Site ile konuşur. Bloklayan istek: ana iş parçacığında ÇAĞIRMA. */
final class Api {
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    private final String url, secret;

    Api(String url, String secret) { this.url = url; this.secret = secret; }

    /** Başarısızlıkta null döner (ağ hatası, 500 vb.). Çağıran "güvenli tarafta" davranmalı. */
    JsonObject post(JsonObject body) {
        try {
            body.addProperty("secret", secret);
            HttpRequest req = HttpRequest.newBuilder(URI.create(url)).timeout(Duration.ofSeconds(10))
                .header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body.toString())).build();
            HttpResponse<String> r = http.send(req, HttpResponse.BodyHandlers.ofString());
            if (r.statusCode() != 200) return null;
            JsonObject o = JsonParser.parseString(r.body()).getAsJsonObject();
            return o.has("ok") && o.get("ok").getAsBoolean() ? o : null;
        } catch (Exception e) {
            return null;
        }
    }
}
