"use client";

import { FiCheckCircle, FiCreditCard } from "react-icons/fi";
import CardWithHeader from "../ui/card-with-header";
import FileUpload from "../ui/file-upload";
import Button from "../ui/button";
import priceFormatter from "@/app/utils/price-formatter";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/app/hooks/use-cart-store";
import { error } from "console";
import { transactionCheckout } from "@/app/services/transaction.service";

const PaymentSteps = () => {
  const { push } = useRouter();
  const { items, customerInfo, reset} = useCartStore();
  const [file, setFile] = useState<File | null>();
  const totalPrice = items.reduce(
    (total, items) => total + items.price * items.qty,
    0,
  );

  const uploadAndConfirm = () => {
    push("/order-status/12");
  };

  const handleCOnfirmPayment = async () => {
    if (!file) {
      alert("Please upload youre payment receipt!");
      return;
    }

    if (!customerInfo) {
      alert("Customer information is missing, please return to checkout!");
      push("/checkout");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("customerName", customerInfo.customerName);
      formData.append(
        "customerContact",
        customerInfo.customerContact!.toString(),
      );
      formData.append("customerAddress", customerInfo.customerAddress);
      formData.append("image", file);
      formData.append(
        "purchasedItems",
        JSON.stringify(
          items.map((item) => ({ productId: item._id, qty: item.qty })),
        ),
      );
      formData.append("totalPayment", totalPrice!.toString());

      const res = await transactionCheckout(formData);
      alert('Transaction created successfully!');
      reset();
      push(`/order-status/${res._id}`)





      // console.log("Transaction response", res)
    } catch (error) {
      console.log(error);
    }
  };

  function setReceiptFile(file: File | null): void {
    throw new Error("Function not implemented.");
  }

  return (
    <CardWithHeader title="Payment Steps">
      <div className="p-5">
        <ol className="list-decimal text-xs pl-2 flex flex-col gap-4 mb-5">
          <li>
            Transfer the total amount of <b>Rp. 1.035.000</b> to your preferred
            bank account listed under 'Payment Options' (BCA, Mandiri or BRI).
          </li>
          <li>
            After completing the transfer, <b>keep the payment receipt</b> or a
            screenshot of the transfer confirmation. This will be needed for the
            next step.
          </li>
          <li>
            Upload the payment receipt/screenshoot using the '
            <b>Upload Receipt & Confirm</b>' button below to validate youre
            transaction.
          </li>
        </ol>
        <FileUpload onFileSelect={setFile} />
      </div>
      <div className="border-t border-gray-200 p-4">
        <div className="flex justify-between font-semibold">
          <div className="text-sm">Total</div>
          <div className="text-primary text-xs">
            {priceFormatter(totalPrice)}
          </div>
        </div>
        <Button
          variant="dark"
          className="w-full mt-4"
          onClick={handleCOnfirmPayment}
        >
          <FiCheckCircle /> Upload Receipt & Confirm
        </Button>
      </div>
    </CardWithHeader>
  );
};

export default PaymentSteps;
