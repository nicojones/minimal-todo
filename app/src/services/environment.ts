export const environment = {
  production: true,
  // url: 'http://localhost'
  url: '/server' // same host that serves the app (todo.kupfer.es)
};

if (process.env.NODE_ENV !== 'production') {
  environment.url = 'http://localhost'
}