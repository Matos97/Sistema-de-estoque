// src/pages/Produto.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Produto() {
    const [produtos, setProdutos] = useState([]);
    const [form, setForm] = useState({ nome: '', descricao: '', preco: '', codigo_barras: '' });

    // Função que roda assim que a página abre para buscar os produtos na API
    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        try {
            const response = await api.get('/produtos');
            setProdutos(response.data);
        } catch (error) {
            alert('Erro ao carregar produtos');
        }
    };

    // Atualiza os dados do formulário conforme o usuário digita
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Função para Salvar o produto (CREATE)
    // Função para Salvar o produto (CREATE)
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Vamos garantir que o preço seja enviado como número (trocando vírgula por ponto se houver)
            const dadosParaSalvar = {
                ...form,
                preco: parseFloat(form.preco.toString().replace(',', '.'))
            };

            await api.post('/produtos', dadosParaSalvar);
            alert('Produto cadastrado com sucesso!');
            setForm({ nome: '', descricao: '', preco: '', codigo_barras: '' }); // Limpa o form
            carregarProdutos(); // Recarrega a lista
        } catch (error) {
            // Agora o alerta vai mostrar a mensagem de erro exata que veio do Node.js!
            const erroReal = JSON.stringify(error.response?.data || error.message);
            alert('Motivo da recusa do Banco de Dados:\n\n' + erroReal);
            console.error(error);
        }
    
    };

    // Função para Deletar produto (DELETE)
    const deletarProduto = async (id) => {
        if(window.confirm('Tem certeza que deseja excluir?')) {
            try {
                await api.delete(`/produtos/${id}`);
                carregarProdutos();
            } catch (error) {
                alert('Erro ao deletar produto.');
            }
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Gestão de Produtos</h2>
            
            {/* Formulário de Cadastro */}
            <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
                <input name="nome" value={form.nome} onChange={handleChange} placeholder="Nome do Produto" required style={{ margin: '5px' }} />
                <input name="descricao" value={form.descricao} onChange={handleChange} placeholder="Descrição" required style={{ margin: '5px' }} />
                <input name="preco" type="number" step="0.01" value={form.preco} onChange={handleChange} placeholder="Preço" required style={{ margin: '5px' }} />
                <input name="codigo_barras" value={form.codigo_barras} onChange={handleChange} placeholder="Código de Barras" required style={{ margin: '5px' }} />
                <button type="submit" style={{ padding: '5px 15px', background: 'blue', color: 'white' }}>Salvar</button>
            </form>

            {/* Lista de Produtos */}
            <h3>Produtos Cadastrados</h3>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#eee' }}>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Código</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {produtos.map(produto => (
                        <tr key={produto.id} style={{ borderBottom: '1px solid #ccc' }}>
                            <td>{produto.id}</td>
                            <td>{produto.nome}</td>
                            <td>R$ {produto.preco}</td>
                            <td>{produto.codigo_barras}</td>
                            <td>
                                <button onClick={() => deletarProduto(produto.id)} style={{ color: 'red', cursor: 'pointer' }}>Excluir</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Produto;