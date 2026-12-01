const express = require('express');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

const courses = [
  { id: 1, title: 'Praticas Integradas: Full Cycle', category: 'DevSecOps' },
  { id: 2, title: 'Analise Estatica de Codigo (SAST)', category: 'Seguranca' }
];

app.get('/', (req, res) => {
  res.json({
    service: 'EduAPI',
    status: 'online'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/courses', (req, res) => {
  res.json({ courses });
});

app.get('/calc', (req, res) => {
  const expr = req.query.expr || '2+2';
  // Insecure eval
  const result = eval(expr);
  res.json({ result });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`EduAPI rodando na porta ${PORT}`);
  });
}

module.exports = app;
