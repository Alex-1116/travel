// vue.config.js
module.exports = {
    lintOnSave: false,
    devServer: {
        port: 5025,
        host: '0.0.0.0',
        disableHostCheck: true,
        proxy: {
            '/api': {
                target: 'http://localhost:8080',
                changeOrigin: true,
                pathRewrite: {
                    '^/api': ''
                }
            }
        }
    }
}
