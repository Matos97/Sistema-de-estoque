// src/pages/Associacao.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Associacao() {
    const [produtos, setProdutos] = useState([]);
    const [fornecedores, setFornecedores] = useState([]);
    
    // Estados para o formulário de cadastro de associação
    const [produtoId, setProdutoId] = useState('');
    const [fornecedorId, setFornecedorId] = useState('');
    
    // Estados para a tabela de visualização
    const [produtoFiltroId, setProdutoFiltroId] = useState('');
    const [listaAssociados, setListaAssociados] = useState([]);

    // Ao carregar a página, busca produtos e fornecedores para preencher os 'selects'
    useEffect(() => {
        carregarDadosBase();
    }, []);

    const carregarDadosBase = async () => {
        try {
            const resProd = await api.get('/produtos');
            const resForn = await api.get('/fornecedores');
            setProdutos(resProd.data);
            setFornecedores(resForn.data);
        } catch (error) {
            alert('Erro ao carregar dados da API.');
        }
    };

    // Função para Criar a Associação
    const handleAssociar = async (e) => {
        e.preventDefault();
        if (!produtoId || !fornecedorId) {
            return alert('Selecione um produto e um fornecedor!');
        }
        try {
            await api.post(`/produtos/${produtoId}/fornecedores/${fornecedorId}`);
            alert('Associação criada com sucesso!');
            
            // Se o usuário estiver olhando a tabela desse mesmo produto, já atualiza ela
            if (produtoId === produtoFiltroId) {
                buscarAssociacoes(produtoId);
            }
        } catch (error) {
            alert('Erro ao associar. Verifique se eles já não estão vinculados.');
        }
    };

    // Função para Listar os fornecedores de um produto
    const buscarAssociacoes = async (idProduto) => {
        if (!idProduto) {
            setListaAssociados([]);
            return;
        }
        try {
            const response = await api.get(`/produtos/${idProduto}/fornecedores`);
            // O backend devolve o produto com a propriedade 'fornecedores' dentro dele
            setListaAssociados(response.data.fornecedores || []);
        } catch (error) {
            alert('Erro ao buscar as associações desse produto.');
        }
    };

    // Função para Remover a Associação
    const handleDesassociar = async (idForn) => {
        if(window.confirm('Tem certeza que deseja remover este fornecedor do produto?')) {
            try {
                await api.delete(`/produtos/${produtoFiltroId}/fornecedores/${idForn}`);
                buscarAssociacoes(produtoFiltroId); // Recarrega a tabelinha
            } catch (error) {
                alert('Erro ao desassociar.');
            }
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Gestão de Associações</h2>
            
            {/* Bloco 1: Criar Associação */}
            <form onSubmit={handleAssociar} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
                <h3>Vincular Produto a um Fornecedor</h3>
                
                <select value={produtoId} onChange={e => setProdutoId(e.target.value)} style={{ margin: '5px', padding: '5px' }}>
                    <option value="">Selecione um Produto...</option>
                    {produtos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                </select>

                <select value={fornecedorId} onChange={e => setFornecedorId(e.target.value)} style={{ margin: '5px', padding: '5px' }}>
                    <option value="">Selecione um Fornecedor...</option>
                    {fornecedores.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                </select>

                <button type="submit" style={{ padding: '5px 15px', background: '#ff9800', color: 'white', border: 'none', cursor: 'pointer' }}>Criar Vínculo</button>
            </form>

            {/* Bloco 2: Consultar e Remover Associações */}
            <div style={{ border: '1px solid #ccc', padding: '15px' }}>
                <h3>Consultar Fornecedores de um Produto</h3>
                
                <select 
                    value={produtoFiltroId} 
                    onChange={e => {
                        setProdutoFiltroId(e.target.value);
                        buscarAssociacoes(e.target.value);
                    }} 
                    style={{ marginBottom: '15px', padding: '5px', width: '100%', maxWidth: '400px' }}
                >
                    <option value="">Escolha um produto para ver quem fornece...</option>
                    {produtos.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                </select>

                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#eee' }}>
                            <th>ID</th>
                            <th>Fornecedor</th>
                            <th>Contato</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listaAssociados.length === 0 ? (
                            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '10px' }}>Nenhum fornecedor vinculado a este produto.</td></tr>
                        ) : (
                            listaAssociados.map(fornecedor => (
                                <tr key={fornecedor.id} style={{ borderBottom: '1px solid #ccc' }}>
                                    <td>{fornecedor.id}</td>
                                    <td>{fornecedor.nome}</td>
                                    <td>{fornecedor.contato}</td>
                                    <td>
                                        <button onClick={() => handleDesassociar(fornecedor.id)} style={{ color: 'red', cursor: 'pointer', border: 'none', background: 'transparent' }}>❌ Remover Vínculo</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Associacao;