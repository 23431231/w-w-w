module.exports = {
    publicPath: './',
    transpileDependencies: [
        'element-plus',
        '@ctrl/tinycolor',
        'vue-router'
    ],
    devServer: {
        port: 8081,
        proxy: {
            '/': { // 把所有请求都代理过去
                target: 'http://localhost:8080',
                changeOrigin: true,
                logLevel: 'debug' // 开启日志，方便看请求转发情况
            }
        }
    }
}