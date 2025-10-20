import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

type Student = {
  id: number;
  name: string;
  username?: string;
  email?: string;
};

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStudents(){
      setLoading(true);
      setError('');
      try{
        const res = await axios.get('https://jsonplaceholder.typicode.com/users');
        setStudents(res.data);
      }catch(e){
        console.error(e);
        setError('Không thể tải danh sách sinh viên.');
      }finally{setLoading(false)}
    }

    fetchStudents();
  },[]);

  return (
    <div style={{padding:16,fontFamily:'Arial'}}>
      <h2>Bài 2: Danh sách sinh viên</h2>
      <p style={{color:'#666'}}>Dùng axios lấy danh sách từ jsonplaceholder.typicode.com/users</p>

      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}

      <ul style={{listStyle:'none', padding:0}}>
        {students.map(s => (
          <li key={s.id} style={{border:'1px solid #eee', padding:10, marginBottom:8}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <div style={{fontWeight:700}}>{s.name}</div>
                <div style={{color:'#555', fontSize:13}}>{s.email}</div>
              </div>
              <div>
                <Link to={`/bai2/${s.id}`}>Xem chi tiết</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default StudentList;
