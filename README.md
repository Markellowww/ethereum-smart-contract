# DAO Smart Contract

**Language / Язык:**  
[English](#english) | [Русский](#russian)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<div id="english"></div>

## 🇺🇸 English Version

This project is an Ethereum smart contract for a decentralized autonomous organization (DAO) that implements a founder voting system with automatic tallying of results.

## Functionality

### Main Features:

1. **Vote Distribution** - votes are assigned to the organization's founders when the smart contract is deployed
2. **Voting** - create polls where a single option is chosen from a list
3. **Automatic Tallying** - results are calculated proportionally to the votes received, after a set deadline or once all founders have voted
4. **Vote Transfer** - part or all of one founder's votes can be transferred to a new founder if more than 50% of the founders' votes approve

## Tech Stack

1. **Solidity** - smart contract language
2. **Hardhat** - development, compilation and testing
3. **Web3.js** - interaction with the contract
4. **MetaMask** - wallet for signing transactions
5. **Geth** - Ethereum client
6. **Sepolia** - test network for deployment

## Usage

### Install Dependencies

```bash
npm install
```

### Compile and Test

```bash
npx hardhat compile
npx hardhat test
```

### Deploy

Create a `.env` file in the project root:

```env
PRIVATE_KEY=your_private_key
RPC_URL=your_rpc_url
```

Pass the founders as `address:votes` pairs separated by spaces:

```bash
node scripts/deploy.js 0xAddress1:50 0xAddress2:30 0xAddress3:20
```

### If errors occur
```bash
npx hardhat clean
npx hardhat test
```

<div id="russian"></div>

## 🇷🇺 Русская версия

Проект представляет собой смарт-контракт Ethereum для распределенной автономной организации (DAO), реализующий систему голосования учредителей с автоматическим подведением итогов.

## Функциональность

### Основные возможности:

1. **Раздача голосов** - голоса распределяются между учредителями организации при деплое смарт-контракта
2. **Проведение голосований** - создание голосований с выбором одного варианта из списка
3. **Автоматическое подведение итогов** - результаты считаются пропорционально полученным голосам после заданной даты или после голосования всех учредителей
4. **Передача голосов** - часть или все голоса одного учредителя передаются новому учредителю при согласии более 50% голосов учредителей

## Технологический стек

1. **Solidity** - язык смарт-контрактов
2. **Hardhat** - разработка, компиляция и тестирование
3. **Web3.js** - взаимодействие с контрактом
4. **MetaMask** - кошелек для подписи транзакций
5. **Geth** - клиент Ethereum
6. **Sepolia** - тестовая сеть для развертывания

## Использование

### Установка зависимостей

```bash
npm install
```

### Компиляция и тестирование

```bash
npx hardhat compile
npx hardhat test
```

### Деплой

Создайте файл `.env` в корне проекта:

```env
PRIVATE_KEY=ваш_приватный_ключ
RPC_URL=адрес_rpc_узла
```

Передайте учредителей парами `адрес:голоса` через пробел:

```bash
node scripts/deploy.js 0xАдрес1:50 0xАдрес2:30 0xАдрес3:20
```

### При возникновении ошибок
```bash
npx hardhat clean
npx hardhat test
```
