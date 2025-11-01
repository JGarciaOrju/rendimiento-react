import { memo } from 'react';
const Title = ({ children }) => {
  // como es un string no hace falta el uso de isEqual
  console.log('rendering title');
  return <h1>{children}</h1>;
};

export default memo(Title);
