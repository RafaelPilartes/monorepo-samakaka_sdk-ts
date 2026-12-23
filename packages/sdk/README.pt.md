# samakaka

[English](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/packages/sdk/README.md)

Angola no teu código: o território, os feriados, o IRT e os bancos, e validadores de IBAN, NIF, BI e números de telemóvel.

```ts
import { calculateIrtGroupA, isHoliday, validatePhone } from 'samakaka';

isHoliday('2026-11-11'); // true
validatePhone('923 000 000').e164; // '+244923000000'
calculateIrtGroupA('250000', '2026-12-22').tax; // '40250.00'
```

- **Cada conjunto de dados cita a fonte**: a lei ou a página oficial de onde vem.
- **Funciona sem rede.** Os dados vêm dentro do pacote, e os documentos e salários que verificas nunca saem da tua aplicação.
- **Não depende de outros pacotes** e já traz os tipos.

## Instalação

```sh
npm i samakaka
```

Funciona no Node 22 ou mais recente e no browser, com módulos ES e CommonJS. Os bundlers ficam só com o que importas: `validateIban` acrescenta cerca de 2 kB a uma página, e o pacote inteiro cerca de 24 kB (minificado e com gzip).

## Exemplos

### Território

As 21 províncias, 326 municípios e 378 comunas da lei de 2024, com os códigos oficiais. A pesquisa não liga a acentos nem a maiúsculas.

```ts
import { getMunicipalities, getParentChain, getProvince, searchTerritory } from 'samakaka';

getProvince('luanda')?.code; // 'AOLDA05'
getMunicipalities('AOLDA05').length; // 16
getParentChain('AOLDA0515')?.province.name; // 'Luanda'
searchTerritory('uige', { kinds: ['province'] })[0]?.name; // 'Uíge'
```

### Feriados e dias úteis

```ts
import { addBusinessDays, countBusinessDays, getHolidays, isHoliday } from 'samakaka';

isHoliday('2026-11-11'); // true
addBusinessDays('2026-12-24', 1); // '2026-12-28'
countBusinessDays('2026-12-01', '2027-01-01'); // 22
getHolidays(2026).holidays[1];
// { date: '2026-01-02', name: 'Ponte (Dia do Ano Novo)', type: 'bridge', legalBasis: 'lei-11-18', ... }
```

### IRT, grupo A

Recebe a matéria coletável do mês, não o salário bruto. Os valores são texto com casas decimais, para não se perderem cêntimos.

```ts
import { calculateIrtGroupA } from 'samakaka';

calculateIrtGroupA('250000', '2026-12-22');
// { error: null, tax: '40250.00', rate: '0.18', fixedAmount: '31250', legalBasis: 'lei-14-25', ... }
```

### Validadores

```ts
import { errorMessagesPt, validateIban, validatePhone } from 'samakaka';

validateIban('AO06 9999 0000 0000 0000 0018 2').isValid; // true

const { errors } = validatePhone('953 000 000'); // ['invalid_prefix']
errors.map((code) => errorMessagesPt[code]);
// ['O número não começa por um prefixo móvel de Angola.']
```

### Bancos

```ts
import { getBankByIbanCode, getBanks } from 'samakaka';

getBanks().length; // 22
getBankByIbanCode('0040')?.name; // 'Banco Angolano de Investimentos, S.A.'
```

## O que está incluído

| Área         | Funções                                                                                                                           |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Território   | `getProvinces`, `getProvince`, `getMunicipalities`, `getMunicipality`, `getCommunes`, `searchTerritory`, `getParentChain`         |
| Feriados     | `getHolidays`, `isHoliday`, `isBusinessDay`, `addBusinessDays`, `countBusinessDays`, `getEasterSunday`                            |
| Impostos     | `calculateIrtGroupA`, `getIrtTable`, `getVatRates`, `getVatRegime`                                                                |
| Validadores  | `validateIban`, `validateNba`, `validateNif`, `validateBi`, `validatePhone`, `validatePassportMrz`                                |
| Formatação   | `formatIban`, `formatPhone`, `computeMrzCheckDigit`                                                                               |
| Outros dados | `getBanks`, `getBank`, `getBankByIbanCode`, `getLanguages`, `getBanknotesAndCoins`, `getPhonePrefixes`, `getSources`, `getSource` |

## Quando alguma coisa está errada

- **Os validadores nunca lançam um erro** por causa de um texto errado: dão `isValid: false` e os motivos em `errors`. O `errorMessagesPt` tem uma frase em português para cada um.
- **`calculateIrtGroupA` e `getHolidays` dizem-no na resposta**, em `error`, por exemplo `invalid_amount` ou `unsupported_year`.
- **O que procura uma só coisa dá `null`** quando ela não existe, como `getProvince` ou `getBank`.
- **Uma data que não existe lança sempre um `RangeError`.** Um ano sem dados também, nas funções que respondem com uma data, um número ou sim e não, porque um simples `false` esconderia o erro.

## Convém saber

- Um validador verifica o formato e os dígitos de controlo. Não sabe se uma conta, um documento ou um número de telemóvel existe.
- `formatStatus` é `confirmed` quando o formato vem de um texto oficial e `observed` quando só se conhece pelo uso.
- Os feriados vão de 2019 até daqui a dez anos.
- Os dias em que só a tarde é livre, como 24 e 31 de dezembro, contam como dias úteis.
- Os dados vêm dentro do pacote. Quando uma lei muda um valor, sai uma nova versão menor (de 0.1.0 para 0.2.0), nunca uma correção, para nenhum cálculo teu mudar sem o escolheres.

## Fontes

Cada conjunto de dados cita as leis e publicações oficiais de onde vem. Os feriados e os impostos trazem o id da lei em `legalBasis`, e `getSource` dá os pormenores:

```ts
import { getSource } from 'samakaka';

getSource('lei-14-25')?.title; // 'Lei n.º 14/25, de 30 de Dezembro (OGE 2026)'
getSource('lei-14-25')?.gazette; // 'DR Iª Série n.º 244'
```

A lista completa está em [sources.md](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/packages/data/sources.md). Este pacote não é um serviço oficial e não substitui a lei publicada.

## Correções

Se vires um dado errado ou em falta, [preenche o formulário](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/issues/new?template=wrong-data.yml) com o link da lei ou da página oficial que o mostra. Para o corrigires tu, segue o [guia de contribuição](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/CONTRIBUTING.md) (em inglês).

## Licença

MIT
