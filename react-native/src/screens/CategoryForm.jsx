import RecordForm from '../components/RecordForm';
export default function CategoryForm({ id }) {
  return (
    <RecordForm id={id} group="categories" back="Categories" title="category" />
  );
}
