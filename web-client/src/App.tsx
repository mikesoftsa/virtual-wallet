import { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/common/Header';
import { Alert } from './components/common/Alert';
import { Sidebar } from './components/layout/Sidebar';
import { ContentHeader } from './components/layout/ContentHeader';
import { CustomerForm } from './components/customers/CustomerForm';
import { type TabType, type AlertState, type MenuItem } from './types';
import { MdAttachMoney, MdPersonAdd, MdCreditCard, MdAccountBalanceWallet } from 'react-icons/md';
import { ChargeForm } from './components/wallets/ChargeForm';
import { PaymentForm } from './components/payments/PaymentForm';
import { BalanceCheck } from './components/wallets/BalanceCheck';

const ALERT_AUTO_HIDE_DURATION = 5000;

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('register');
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    type: 'info',
    message: '',
  });

  const menuItems: MenuItem[] = useMemo(
    () => [
      {
        id: 'register',
        name: 'Registrar Cliente',
        icon: MdPersonAdd,
        description: 'Registrar nuevo cliente en el sistema'
      },
      {
        id: 'charge',
        name: 'Recargar Billetera',
        icon: MdAttachMoney,
        description: 'Agregar saldo a la billetera virtual',
      },
      {
        id: 'balance',
        name: 'Consultar Saldo',
        icon: MdAccountBalanceWallet,
        description: 'Ver saldo actual de la billetera',
      },
      {
        id: 'pay',
        name: 'Realizar Pago',
        icon: MdCreditCard,
        description: 'Pagar con token de confirmación'
      }
    ],
    []
  );

  const showAlert = useCallback((type: AlertState['type'], message: string) => {
    setAlert({ show: true, type, message });
  }, []);

  const hideAlert = useCallback(() => {
    setAlert(prev => ({ ...prev, show: false }));
  }, []);

  useEffect(() => {
    if (alert.show) {
      const timer = setTimeout(() => {
        hideAlert();
      }, ALERT_AUTO_HIDE_DURATION);

      return () => clearTimeout(timer);
    }
  }, [alert.show, hideAlert]);

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  const renderTabContent = useCallback(() => {
    switch (activeTab) {
      case 'register':
        return (
          <CustomerForm
            onSuccess={(message) => showAlert('success', message)}
            onError={(message) => showAlert('error', message)}
          />
        );
      case 'charge':
        return (
          <ChargeForm
            onSuccess={(message) => showAlert('success', message)}
            onError={(message) => showAlert('error', message)}
          />
        );
      case 'pay':
        return (
          <PaymentForm
            onSuccess={(message) => showAlert('success', message)}
            onError={(message) => showAlert('error', message)}
          />
        );
      case 'balance':
        return (
          <BalanceCheck
            onSuccess={(message) => showAlert('success', message)}
            onError={(message) => showAlert('error', message)}
          />
        );
      default:
        return null;
    }
  }, [activeTab, showAlert]);

  const activeMenuItem = useMemo(
    () => menuItems.find(item => item.id === activeTab),
    [menuItems, activeTab]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {alert.show && (
          <div className="mb-6">
            <Alert
              type={alert.type}
              message={alert.message}
              onClose={hideAlert}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
          </div>

          <div className="lg:col-span-3">
            <ContentHeader activeItem={activeMenuItem} />

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;