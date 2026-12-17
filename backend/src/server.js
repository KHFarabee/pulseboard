import Hapi from '@hapi/hapi';

const start = async () => {
    try {
        const server = Hapi.server(
            {
                port: Number(process.env.PORT) || 3000,
                host: process.env.HOST || 'localhost'
            }
        )
        server.route({
            method: 'GET',
            path: '/health',
            handler: (request, h) => {
                return h.response({
                    status: 'ok',
                    service: 'pulseboard-api',
                    timestamp: new Date().toISOString()
                }).code(200)
            }
        })
        await server.start();
        console.log(`Server running on ${server.info.uri}`)
    } catch(error){
        console.error('Failed to start server: ', error);
        process.exit(1);
    }
}

start();