import { createApp } from '../server.js';

const [handleRequest] = createApp().listeners('request');

export default function handler(req, res) {
  req.url = '/api/card';
  return handleRequest(req, res);
}
