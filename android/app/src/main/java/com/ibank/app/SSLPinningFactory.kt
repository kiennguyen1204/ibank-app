package com.ibank.app

import android.util.Log
import com.facebook.react.modules.network.OkHttpClientFactory
import com.facebook.react.modules.network.OkHttpClientProvider
import okhttp3.CertificatePinner
import okhttp3.OkHttpClient

class SSLPinningFactory : OkHttpClientFactory {
    companion object {
        private const val TAG = "SSLPinningFactory"

        // Get SSL configuration from BuildConfig (environment variables)
        private val hostname = BuildConfig.SSL_HOSTNAME
        private val sha256Keys = listOfNotNull(
            if (BuildConfig.SSL_CERT_1.isNotEmpty()) formatCertPin(BuildConfig.SSL_CERT_1) else null,
            if (BuildConfig.SSL_CERT_2.isNotEmpty()) formatCertPin(BuildConfig.SSL_CERT_2) else null
        )
        
        // Ensure certificate pin has the correct format (sha256/ prefix)
        private fun formatCertPin(pin: String): String {
            return if (pin.startsWith("sha256/") || pin.startsWith("sha1/")) {
                pin
            } else {
                "sha256/$pin"
            }
        }
    }

    override fun createNewNetworkModuleClient(): OkHttpClient {
        val clientBuilder = OkHttpClientProvider.createClientBuilder()

        // Only apply SSL pinning if hostname and certificates are configured
        if (hostname.isNotEmpty() && sha256Keys.isNotEmpty()) {
            Log.d(TAG, "Creating OkHttp client with SSL pinning for hostname: $hostname")
            Log.d(TAG, "SSL Pins: ${sha256Keys.joinToString(", ")}")

            val certificatePinnerBuilder = CertificatePinner.Builder()

            // Add certificate pins for the hostname
            for (key in sha256Keys) {
                certificatePinnerBuilder.add(hostname, key)
                Log.d(TAG, "Added SSL pin: $key")
            }

            val certificatePinner = certificatePinnerBuilder.build()
            Log.d(TAG, "SSL Pinning enabled - any request to $hostname will be validated against pinned certificates")
            return clientBuilder.certificatePinner(certificatePinner).build()
        } else {
            Log.w(TAG, "SSL Pinning not configured - hostname or certificates missing from environment")
            return clientBuilder.build()
        }
    }
}
