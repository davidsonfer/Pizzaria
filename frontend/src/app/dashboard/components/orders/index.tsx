'use client'

import { OrderProps } from "@/lib/order.type";
import styles from "./styles.module.scss";
import { RefreshCcw } from "lucide-react";
import { ModalOrder } from "../modal";
import { use } from "react";
import { OrderContext } from "@/providers/order";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


interface Props {
  orders: OrderProps[];
}

export function Orders({ orders }: Props) {

  
  const { isOpen, onRequestOpen} = use(OrderContext)
  const router = useRouter()

  function handleDetailOrder(order_id: string){
    onRequestOpen(order_id)
  }

  function handleRefresh(){
    router.refresh()
    toast.success('Atualizado com sucesso!')
  }

  return (
    <>
      <main className={styles.container}>
        <section className={styles.containerHeader}>
          <h1>Últimos Pedidos</h1>
          <button>
            <RefreshCcw size={24} color="#3fffa3" onClick={handleRefresh}/>
          </button>
        </section>

        <section className={styles.listOrders}>

          {orders.length === 0 && (
            <span className={styles.emptyItem}>Nenhum pedido encontrado</span>
          )}

          {orders.map((order) => (
            <button key={order.id} className={styles.orderItem} onClick={() => handleDetailOrder(order.id)}>
              <div className={styles.tag}></div>
              <span>Mesa: {order.table}</span>
            </button>
          ))}
        </section>
      </main>
      
          {isOpen && <ModalOrder/>}

    </>
  );
}
