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

// Exemplo: cálculo simples via função segura
app.get('/calc', (req, res) => {
  const expr = req.query.expr || '2+2';
  // Não use eval; suporte apenas números e +,-,*,/
  const safe = expr.match(/^[0-9+\-*/ ().]+$/) ? Function(`return ${expr}`)() : null;
  res.json({ result: safe });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`EduAPI rodando na porta ${PORT}`);
  });
}

module.exports = app;
