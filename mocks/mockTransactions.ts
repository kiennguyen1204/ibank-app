import { TransactionItemProps } from '@/components/TransactionItem';

const transactions: TransactionItemProps[] = [
  {
    id: '1',
    icon: 'wallet',
    title: 'Income: Salary Oct',
    status: 'Successfully',
    amount: 1200,
    color: '#FF5A5F',
    type: 'income',
    date: '2024-10-01',
  },
  {
    id: '2',
    icon: 'wallet',
    title: 'Electric Bill',
    status: 'Successfully',
    amount: 480,
    color: '#2196F3',
    type: 'expense',
    date: '2024-10-02',
  },
  {
    id: '3',
    icon: 'wallet',
    title: 'Income : Jane transfers',
    status: 'Successfully',
    amount: 500,
    color: '#FFB300',
    type: 'income',
    date: '2024-10-03',
  },
  {
    id: '4',
    icon: 'wallet',
    title: 'Internet Bill',
    status: 'Successfully',
    amount: 100,
    color: '#26C6DA',
    type: 'expense',
    date: '2024-10-04',
  },
];

export default transactions;
