import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Protected({ children, role }) {
  const nav = useNavigate();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    api.me().then(u => {
      if (!role || u.role === role || (Array.isArray(role) && role.includes(u.role))) {
        setOk(true);
      } else { nav('/'); }
    }).catch(()=> nav('/login'));
  }, []);
  return ok ? children : null;
}
