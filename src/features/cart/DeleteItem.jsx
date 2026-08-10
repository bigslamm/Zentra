// import Button from '../../ui/Button';
import { deleteItem } from './cartSlice';
import { useDispatch } from 'react-redux';

export default function DeleteItem({ productId }) {
  const dispatch = useDispatch();
  return (
    <button type="small" onClick={() => dispatch(deleteItem(productId))}>
      Delete
    </button>
  );
}
