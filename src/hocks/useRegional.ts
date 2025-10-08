import { useSelector } from 'react-redux';
import { RootState } from '../store/store'; // Adjust the path to your store

const useRegional = () => {
  const regional = useSelector((state: RootState) => state.country?.regional);
  return regional;
};

export default useRegional;