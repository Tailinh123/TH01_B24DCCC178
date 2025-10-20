import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

type Student = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: any;
};

const StudentDetail: React.FC = () => {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if(!id) return;
    async function fetchStudent(){
      setLoading(true); setError('');
      try{
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setStudent(res.data);
      }catch(e){
        console.error(e);
        setError('Không tìm thấy sinh viên');
      }finally{setLoading(false)}
    }
    fetchStudent();
  },[id]);

  return (
    <div style={{padding:16,fontFamily:'Arial'}}>
      <h2>Chi tiết sinh viên</h2>
      <div style={{marginBottom:12}}><Link to="/bai2">← Quay lại danh sách</Link></div>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {student && (
        <div style={{border:'1px solid #eee', padding:12}}>
          <div style={{fontSize:18, fontWeight:700}}>{student.name}</div>
          <div>Email: {student.email}</div>
          <div>SĐT: {student.phone}</div>
          <div>Website: <a href={`http://${student.website}`} target="_blank" rel="noreferrer">{student.website}</a></div>
          <div>Địa chỉ: {student.address?.street}, {student.address?.city}</div>
        </div>
      )}
    </div>
  )
}

export default StudentDetail;
