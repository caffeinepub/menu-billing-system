import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  ChefHat,
  LayoutDashboard,
  Plus,
  Receipt,
  ShoppingCart,
  Trash2,
  Utensils,
} from "lucide-react";
import { useState } from "react";

interface MenuItem {
  id: number;
  name: string;
  price: number;
}

interface BillItem {
  item: string;
  price: number;
  qty: number;
  amount: number;
}

export default function App() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [bill, setBill] = useState<BillItem[]>([]);
  const [total, setTotal] = useState(0);
  const [selectedMenuIndex, setSelectedMenuIndex] = useState<number | null>(
    null,
  );
  const [receipt, setReceipt] = useState("");

  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [qty, setQty] = useState("");

  const handleAddItem = () => {
    const name = itemName.trim();
    const price = Number.parseFloat(itemPrice);
    if (!name || Number.isNaN(price) || price <= 0) return;
    setMenu((prev) => [...prev, { id: prev.length + 1, name, price }]);
    setItemName("");
    setItemPrice("");
  };

  const handleAddToBill = () => {
    if (selectedMenuIndex === null) return;
    const quantity = Number.parseInt(qty);
    if (Number.isNaN(quantity) || quantity <= 0) return;
    const selected = menu[selectedMenuIndex];
    const amount = selected.price * quantity;
    setBill((prev) => [
      ...prev,
      { item: selected.name, price: selected.price, qty: quantity, amount },
    ]);
    setTotal((prev) => prev + amount);
    setQty("");
  };

  const handleGenerateReceipt = () => {
    if (bill.length === 0) return;
    const now = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const lines = [
      "======== RECEIPT ========",
      `Date: ${now}`,
      "-------------------------",
      ...bill.map(
        (b) => `${b.item} (${b.qty} x \u20b9${b.price}) = \u20b9${b.amount}`,
      ),
      "-------------------------",
      `TOTAL = \u20b9${total}`,
      "Thank You! Come Again \ud83d\ude4f",
    ];
    setReceipt(lines.join("\n"));
  };

  const handleClearAll = () => {
    setMenu([]);
    setBill([]);
    setTotal(0);
    setSelectedMenuIndex(null);
    setReceipt("");
    setItemName("");
    setItemPrice("");
    setQty("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Nav */}
      <aside className="bg-sidebar w-full flex items-center gap-4 px-6 py-3 shadow-md">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5">
            <ChefHat className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-sidebar-foreground font-bold text-lg tracking-wide">
            GustoBill
          </span>
        </div>
        <Separator
          orientation="vertical"
          className="h-6 bg-sidebar-border mx-2"
        />
        <nav className="flex items-center gap-1">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
            data-ocid="nav.dashboard.link"
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>New Bill</span>
          </div>
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sidebar-foreground text-sm font-medium cursor-pointer hover:bg-sidebar-accent transition-colors"
            data-ocid="nav.menu.link"
          >
            <Utensils className="h-4 w-4" />
            <span>Menu</span>
          </div>
        </nav>
        <div className="ml-auto text-sidebar-foreground text-sm font-semibold tracking-widest uppercase opacity-70">
          Menu Billing System
        </div>
      </aside>

      <main className="flex-1 p-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-6">
              {/* Add Menu Item */}
              <section
                className="bg-card rounded-2xl shadow-card p-6"
                data-ocid="menu.panel"
              >
                <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Plus className="h-4 w-4 text-primary" />
                  Add Menu Item
                </h2>
                <div className="space-y-3">
                  <div>
                    <Label
                      htmlFor="item-name"
                      className="text-sm text-muted-foreground mb-1 block"
                    >
                      Item Name
                    </Label>
                    <Input
                      id="item-name"
                      placeholder="e.g. Paneer Butter Masala"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
                      className="rounded-lg"
                      data-ocid="menu.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="item-price"
                      className="text-sm text-muted-foreground mb-1 block"
                    >
                      Price (&#8377;)
                    </Label>
                    <Input
                      id="item-price"
                      type="number"
                      placeholder="e.g. 180"
                      value={itemPrice}
                      onChange={(e) => setItemPrice(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
                      className="rounded-lg"
                      data-ocid="menu.price.input"
                    />
                  </div>
                  <Button
                    type="button"
                    onClick={handleAddItem}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                    data-ocid="menu.add_button"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add Item
                  </Button>
                </div>
              </section>

              {/* Menu List */}
              <section
                className="bg-card rounded-2xl shadow-card p-6 flex flex-col gap-4"
                data-ocid="menu.list"
              >
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                  <Utensils className="h-4 w-4 text-primary" />
                  Menu
                  {menu.length > 0 && (
                    <span className="ml-auto text-xs bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                      {menu.length} items
                    </span>
                  )}
                </h2>

                <ScrollArea className="h-48 rounded-lg border border-border">
                  {menu.length === 0 ? (
                    <div
                      className="flex items-center justify-center h-48 text-muted-foreground text-sm"
                      data-ocid="menu.empty_state"
                    >
                      No items yet — add one above
                    </div>
                  ) : (
                    <div className="p-1">
                      {menu.map((item, idx) => (
                        <button
                          type="button"
                          key={item.id}
                          onClick={() => setSelectedMenuIndex(idx)}
                          className={`w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg mb-0.5 transition-colors text-sm ${
                            selectedMenuIndex === idx
                              ? "bg-primary text-primary-foreground font-medium"
                              : "hover:bg-muted text-foreground"
                          }`}
                          data-ocid={`menu.item.${idx + 1}`}
                        >
                          <span>{item.name}</span>
                          <span className="font-semibold">₹{item.price}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                <Separator />

                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Label
                      htmlFor="qty"
                      className="text-xs text-muted-foreground mb-1 block"
                    >
                      Quantity
                    </Label>
                    <Input
                      id="qty"
                      type="number"
                      placeholder="e.g. 2"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddToBill()}
                      className="rounded-lg"
                      data-ocid="menu.qty.input"
                    />
                  </div>
                  <Button
                    type="button"
                    onClick={handleAddToBill}
                    disabled={selectedMenuIndex === null}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                    data-ocid="menu.add_to_bill.button"
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" /> Add to Bill
                  </Button>
                </div>
                {selectedMenuIndex !== null && (
                  <p className="text-xs text-muted-foreground -mt-2">
                    Selected:{" "}
                    <span className="text-primary font-medium">
                      {menu[selectedMenuIndex]?.name}
                    </span>
                  </p>
                )}
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6">
              {/* Current Bill */}
              <section
                className="bg-card rounded-2xl shadow-card p-6"
                data-ocid="bill.panel"
              >
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                  <ShoppingCart className="h-4 w-4 text-primary" />
                  Current Bill
                </h2>

                <ScrollArea className="h-48 rounded-lg border border-border">
                  {bill.length === 0 ? (
                    <div
                      className="flex items-center justify-center h-48 text-muted-foreground text-sm"
                      data-ocid="bill.empty_state"
                    >
                      No items added yet
                    </div>
                  ) : (
                    <div className="p-1">
                      {bill.map((b, idx) => (
                        <div
                          key={`${b.item}-${idx}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-lg mb-0.5 hover:bg-muted text-sm"
                          data-ocid={`bill.item.${idx + 1}`}
                        >
                          <span className="text-foreground">
                            {b.item}{" "}
                            <span className="text-muted-foreground">
                              x {b.qty}
                            </span>
                          </span>
                          <span className="font-semibold text-foreground">
                            ₹{b.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                <div className="mt-4 flex items-center justify-between bg-muted rounded-xl px-4 py-3">
                  <span className="text-sm font-semibold text-foreground">
                    Total
                  </span>
                  <span className="text-xl font-bold text-primary">
                    ₹{total}
                  </span>
                </div>

                <div className="mt-4 flex gap-3">
                  <Button
                    type="button"
                    onClick={handleGenerateReceipt}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                    disabled={bill.length === 0}
                    data-ocid="bill.generate_receipt.button"
                  >
                    <Receipt className="h-4 w-4 mr-1" /> Generate Receipt
                  </Button>
                  <Button
                    type="button"
                    onClick={handleClearAll}
                    variant="outline"
                    className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-lg"
                    data-ocid="bill.clear_all.button"
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Clear All
                  </Button>
                </div>
              </section>

              {/* Receipt */}
              <section
                className="bg-card rounded-2xl shadow-card p-6"
                data-ocid="receipt.panel"
              >
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Receipt className="h-4 w-4 text-primary" />
                  Receipt
                </h2>
                {receipt ? (
                  <pre
                    className="font-mono text-xs bg-muted rounded-xl p-4 whitespace-pre-wrap text-foreground leading-relaxed"
                    data-ocid="receipt.success_state"
                  >
                    {receipt}
                  </pre>
                ) : (
                  <div
                    className="flex items-center justify-center h-32 rounded-xl border border-dashed border-border text-muted-foreground text-sm"
                    data-ocid="receipt.empty_state"
                  >
                    Receipt will appear here after generation
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center py-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()}. Built with &#x2665; using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
