import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSubmitContactForm } from "../api";
import toast from "react-hot-toast";

const ContactModal = ({ isOpen, setIsOpen }) => {
  // State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setphone] = useState("");
  const [message, setMessage] = useState("");

  // Validation errors
  const [errors, setErrors] = useState({});

  // Validate fields
  const validateForm = () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";
    }
    if (!message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const { mutate: submitForm, isPending: isSubmit } = useSubmitContactForm({
    onSuccess: (data) => {
      if (data?.success) {
        toast.success(data?.msg);
        // Reset form
        setName("");
        setEmail("");
        setMessage("");
        setphone("");
        setIsOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;
    submitForm({
      name: name,
      email: email,
      phone: phone,
      message: message,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
              zIndex: 9998,
              pointerEvents: "auto",
            }}
          />

          {/* Modal */}
          <motion.div
            initial={{ x: 300, opacity: 0, scale: 0.95 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 300, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 130 }}
            style={{
              position: "fixed",
              top: "80px",
              right: "20px",
              width: "320px",
              maxWidth: "90vw",
              background: "rgba(255,255,255,0.98)",
              borderRadius: "24px",
              padding: "24px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              zIndex: 10000,
              border: "1px solid rgba(200,200,200,0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              pointerEvents: "auto",
            }}
          >
            {/* Header */}
            <h3
              style={{
                fontSize: "22px",
                fontWeight: 700,
                marginBottom: "12px",
                textAlign: "center",
                color: "#1e293b",
              }}
            >
              Plan Your Trip
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "#475569",
                textAlign: "center",
                marginBottom: "12px",
              }}
            >
              Fill out the form below and our travel experts will contact you
              shortly.
            </p>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {/* Name */}
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: errors.name
                      ? "1px solid #ef4444"
                      : "1px solid #ccc",
                    outline: "none",
                    width: "100%",
                    fontSize: "14px",
                  }}
                />
                {errors.name && (
                  <p style={{ color: "#ef4444", fontSize: "12px" }}>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: errors.email
                      ? "1px solid #ef4444"
                      : "1px solid #ccc",
                    outline: "none",
                    width: "100%",
                    fontSize: "14px",
                  }}
                />
                {errors.email && (
                  <p style={{ color: "#ef4444", fontSize: "12px" }}>
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="phone"
                  placeholder="Your Phone Number"
                  value={phone}
                  onChange={(e) => setphone(e.target.value)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: errors.email
                      ? "1px solid #ef4444"
                      : "1px solid #ccc",
                    outline: "none",
                    width: "100%",
                    fontSize: "14px",
                  }}
                />
                {errors.phone && (
                  <p style={{ color: "#ef4444", fontSize: "12px" }}>
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  rows={3}
                  placeholder="Tell us about your travel plans"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: errors.message
                      ? "1px solid #ef4444"
                      : "1px solid #ccc",
                    outline: "none",
                    fontSize: "14px",
                    resize: "none",
                    width: "100%",
                  }}
                />
                {errors.message && (
                  <p style={{ color: "#ef4444", fontSize: "12px" }}>
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Button */}
              <button
                type="submit"
                style={{
                  borderRadius: "9999px",
                  padding: "12px",
                  background: "linear-gradient(to right, #8b5cf6, #3b82f6)",
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "none",
                  fontSize: "15px",
                  boxShadow: "0 4px 12px rgba(139,92,246,0.4)",
                }}
              >
                {isSubmit ? "Sending..." : " Send Inquiry"}
              </button>
            </form>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                fontSize: "20px",
                color: "#64748b",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            {/* Footer Quote */}
            <p
              style={{
                fontSize: "12px",
                fontStyle: "italic",
                textAlign: "center",
                color: "#64748b",
              }}
            >
              "Adventure awaits – let's make it unforgettable!"
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
