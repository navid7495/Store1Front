import React from 'react';
import { CheckoutPage as CheckoutComponent } from '../components/Checkout';
import Breadcrumbs from '../components/Common/Breadcrumbs';

const CheckoutPage = () => {
  const breadcrumbItems = [
    { label: 'خانه', href: '/' },
    { label: 'سبد خرید', href: '/cart' },
    { label: 'تسویه حساب', href: '/checkout' },
  ];

  return (
    <div>
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </div>
      <CheckoutComponent />
    </div>
  );
};

export default CheckoutPage;