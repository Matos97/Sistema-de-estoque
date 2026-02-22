// src/pages/Fornecedor.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Fornecedor() {
    const [fornecedores, setFornecedores] = useState([]);
    const [form, setForm] = useState({ nome: '', cnpj: '', endereco: '', contato: '' });

    useEffect(() => {
        carregarFornecedores();
    }, []);

    const carregarFornecedores = async () => {
        try {
            const response = await api.get('/fornecedores');
            setFornecedores(response.data);
        } catch (error) {
            alert('Erro ao carregar fornecedores');
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/fornecedores', form);
            alert('Fornecedor cadastrado com sucesso!');
            setForm({ nome: '', cnpj: '', endereco: '', contato: '' });
            carregarFornecedores();
        } catch (error) {
            const mensagemErro = error.response?.data?.detalhes || error.message;
            alert('Erro ao salvar fornecedor: ' + mensagemErro);
        }
    };

    const deletarFornecedor = async (id) => {
        if(window.confirm('Tem certeza que deseja excluir este fornecedor?')) {
            try {
                await api.delete(`/fornecedores/${id}`);
                carregarFornecedores();
            } catch (error) {
                alert('Erro ao deletar fornecedor.');
            }
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Gestão de Fornecedores</h2>
            
            <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
                <input name="nome" value={form.nome} onChange={handleChange} placeholder="Nome do Fornecedor" required style={{ margin: '5px' }} />
                <input name="cnpj" value={form.cnpj} onChange={handleChange} placeholder="CNPJ" required style={{ margin: '5px' }} />
                <input name="endereco" value={form.endereco} onChange={handleChange} placeholder="Endereço" required style={{ margin: '5px' }} />
                <input name="contato" value={form.contato} onChange={handleChange} placeholder="Contato (Telefone/Email)" required style={{ margin: '5px' }} />
                <button type="submit" style={{ padding: '5px 15px', background: 'green', color: 'white' }}>Salvar Fornecedor</button>
            </form>

            <h3>Fornecedores Cadastrados</h3>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#eee' }}>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>CNPJ</th>
                        <th>Endereço</th>
                        <th>Contato</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {fornecedores.map(fornecedor => (
                        <tr key={fornecedor.id} style={{ borderBottom: '1px solid #ccc' }}>
                            <td>{fornecedor.id}</td>
                            <td>{fornecedor.nome}</td>
                            <td>{fornecedor.cnpj}</td>
                            <td>{fornecedor.endereco}</td>
                            <td>{fornecedor.contato}</td>
                            <td>
                                <button onClick={() => deletarFornecedor(fornecedor.id)} style={{ color: 'red', cursor: 'pointer' }}>Excluir</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Fornecedor;