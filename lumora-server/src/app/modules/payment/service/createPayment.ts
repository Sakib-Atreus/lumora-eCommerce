import { PaymentType } from "../payment.constant";
import { PaymentModel } from "../payment.model";
import { Types } from "mongoose";

export const createPayment = async ({
  orderObjId,
  orderId,
  name,
  email,
  transactionId,
  validatedData,
}: {
  orderObjId: Types.ObjectId;
  orderId: string;
  name: string;
  email: string;
  transactionId: string;
  validatedData?: any;
}) => {
  const payment = await PaymentModel.create({
    order: orderObjId,
    orderId,
    name,
    email,
    transactionId,
    amount: parseFloat(validatedData.amount || "0"),
    type: PaymentType.payment,
    details: validatedData,
  });

  return payment;
};
