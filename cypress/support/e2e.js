import './commands'
import 'cypress-plugin-api'
import './apiRequest/apiGetToken'

//VOs
import transactionsVO from '../fixtures/transactionVO.json'
import userVO from '../fixtures/userVO.json'

//mensagens de validação
import mensagensSucesso from '../fixtures/mensagensRetorno/mensagensSucesso.json'
import mensagensFalha from '../fixtures/mensagensRetorno/mensagensFalha.json'

export {
    transactionsVO,
    userVO,
    mensagensSucesso,
    mensagensFalha
}