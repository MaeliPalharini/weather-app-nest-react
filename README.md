# 🌦️ Weather App

Um aplicativo simples de clima construído com **TypeScript, Node/NestJS e React**, que permite ao usuário digitar o nome de uma cidade e visualizar informações meteorológicas em tempo real, consumindo dados da **API Open-Meteo**.

---

## 🚀 Funcionalidades
- Entrada de cidade pelo usuário.
- Conversão do nome da cidade em latitude/longitude usando a **API de Geocodificação do Open-Meteo**.
- Consulta à **Forecast API do Open-Meteo** para obter dados climáticos.
- Exibição da **temperatura atual, velocidade do vento e hora da medição**.
- Tratamento de erros (cidade inválida, falha de rede, resposta inesperada).

---

## 📂 Estrutura do Projeto
    weather-app/
    │
    ├── backend/ # Projeto NestJS
    │ ├── src/
    │ │ ├── modules/
    │ │ │ └── weather/
    │ │ │ ├── weather.controller.ts
    │ │ │ ├── weather.service.ts
    │ │ │ └── weather.module.ts
    │ │ └── main.ts
    │ └── package.json
    │
    ├── frontend/ # Projeto React
    │ ├── src/
    │ │ ├── components/ # Ex: WeatherCard.tsx
    │ │ ├── pages/ # Ex: Home.tsx
    │ │ ├── services/ # API calls para o backend
    │ │ └── App.tsx
    │ └── package.json
    │
    └── README.md
    │
    └── gitignore

---

## ⚙️ Tecnologias
- **Backend**: NestJS, Node.js, TypeScript, Axios
- **Frontend**: React, Vite, TypeScript, TailwindCSS
- **API Externa**: [Open-Meteo](https://open-meteo.com/)

---

## 🔧 Instalação e Execução

### Pré-requisitos
- Node.js >= 18
- npm ou yarn

### Clone o repositório

git clone https://github.com/seu-usuario/weather-app.git
cd weather-app

## 🧪 Casos de Teste

✅ Cidade válida: São Paulo → retorna dados de clima.

❌ Cidade inválida: Xyzlandia → retorna mensagem de erro amigável.

⚠️ Cenário extremo: resposta lenta da API → app não trava, exibe erro se exceder timeout.

📖 Documentação da API Open-Meteo

Geocoding API
 → converte nomes de cidades em coordenadas.

Forecast API
 → fornece dados climáticos usando latitude e longitude.

👩‍💻 Autor

Desenvolvido por Maeli durante estudos com IA e integração de APIs públicas.