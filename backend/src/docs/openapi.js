export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Affiliate Backend API",
    version: "1.0.0",
    description: "API docs for auth, profile, and Shopee affiliate link generation."
  },
  servers: [
    {
      url: "http://localhost:4000",
      description: "Local server"
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    },
    schemas: {
      AuthPayload: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", example: "publisher@example.com" },
          password: { type: "string", example: "secret123" },
          name: { type: "string", example: "Publisher" }
        }
      },
      GoogleAuthPayload: {
        type: "object",
        required: ["idToken"],
        properties: {
          idToken: {
            type: "string",
            example: "google-id-token-from-frontend"
          },
          username: {
            type: "string",
            example: "publisher_vu"
          },
          name: {
            type: "string",
            example: "Vu"
          }
        }
      },
      User: {
        type: "object",
        properties: {
          id: { type: "string" },
          userId: { type: "string" },
          gmail: { type: "string" },
          fullName: { type: "string", nullable: true },
          displayName: { type: "string", nullable: true },
          avatar: { type: "string", nullable: true },
          phone: { type: "string", nullable: true },
          dob: { type: "string", nullable: true, format: "date-time" },
          gender: { type: "string", example: "PRIVATE" },
          bio: { type: "string", nullable: true },
          address: { type: "string", nullable: true },
          referralCode: { type: "string" },
          authProvider: { type: "string", example: "GOOGLE" },
          role: { type: "string", example: "PUBLISHER" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" }
        }
      },
      ShopeeAffiliateLinkRequest: {
        type: "object",
        required: ["originUrl"],
        properties: {
          originUrl: {
            type: "string",
            example: "https://shopee.vn/test-product-i.1.2"
          }
        }
      },
      PublicCommission: {
        type: "object",
        properties: {
          sharePercent: { type: "number", example: 50 },
          displayed: {
            type: "object",
            properties: {
              rate: { type: "number", nullable: true, example: 6 },
              amount: { type: "number", nullable: true, example: 5000 }
            }
          }
        }
      },
      Wallet: {
        type: "object",
        properties: {
          id: { type: "string" },
          userId: { type: "string" },
          currentBalance: { type: "integer", example: 0 },
          totalReceived: { type: "integer", example: 0 },
          totalWithdrawn: { type: "integer", example: 0 }
        }
      },
      BankAccountPayload: {
        type: "object",
        required: ["bankCode", "accountNumber", "accountName"],
        properties: {
          bankCode: { type: "string", example: "VCB" },
          bankBin: { type: "string", example: "970436" },
          accountNumber: { type: "string", example: "123456789" },
          accountName: { type: "string", example: "NGUYEN VAN VU" },
          isDefault: { type: "boolean", example: true }
        }
      },
      Error: {
        type: "object",
        properties: {
          message: { type: "string" },
          statusCode: { type: "number" }
        }
      }
    }
  },
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Check API health",
        responses: {
          200: {
            description: "API is healthy"
          }
        }
      }
    },
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthPayload" }
            }
          }
        },
        responses: {
          201: { description: "Registered successfully" },
          400: { description: "Invalid payload" },
          409: { description: "Email already registered" }
        }
      }
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login and receive JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AuthPayload" }
            }
          }
        },
        responses: {
          200: { description: "Logged in successfully" },
          401: { description: "Invalid email or password" }
        }
      }
    },
    "/api/auth/google": {
      post: {
        tags: ["Auth"],
        summary: "Login or register with Google OAuth idToken",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/GoogleAuthPayload" }
            }
          }
        },
        responses: {
          200: { description: "Logged in with Google successfully" },
          400: { description: "Missing idToken" },
          401: { description: "Invalid Google token" },
          500: { description: "Google OAuth client ID is not configured" }
        }
      }
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get current auth profile",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Current user" },
          401: { description: "Invalid token" }
        }
      }
    },
    "/api/users/me": {
      get: {
        tags: ["Profile"],
        summary: "Get my profile",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "My profile" }
        }
      },
      patch: {
        tags: ["Profile"],
        summary: "Update my profile",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  fullName: { type: "string", example: "Nguyen Van Vu" },
                  displayName: { type: "string", example: "Vu Affiliate" },
                  phone: { type: "string", example: "0822423381" },
                  dob: { type: "string", example: "2003-01-01" },
                  gender: { type: "string", enum: ["MALE", "FEMALE", "OTHER", "PRIVATE"] },
                  bio: { type: "string", nullable: true, example: "Shopee affiliate publisher" },
                  address: { type: "string", example: "Ha Noi" }
                }
              }
            },
            "multipart/form-data": {
              schema: {
                type: "object",
                properties: {
                  avatar: { type: "string", format: "binary" },
                  fullName: { type: "string" },
                  displayName: { type: "string" },
                  phone: { type: "string" },
                  dob: { type: "string" },
                  gender: { type: "string", enum: ["MALE", "FEMALE", "OTHER", "PRIVATE"] },
                  bio: { type: "string" },
                  address: { type: "string" }
                }
              }
            }
          }
        },
        responses: {
          200: { description: "Profile updated" }
        }
      }
    },
    "/api/users/me/password": {
      patch: {
        tags: ["Profile"],
        summary: "Change my password",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["currentPassword", "newPassword"],
                properties: {
                  currentPassword: { type: "string", example: "secret123" },
                  newPassword: { type: "string", example: "newsecret123" }
                }
              }
            }
          }
        },
        responses: {
          200: { description: "Password updated" }
        }
      }
    },
    "/api/affiliate/links": {
      post: {
        tags: ["Affiliate"],
        summary: "Convert Shopee product URL to affiliate URL",
        description: "Requires Shopee Affiliate credentials in .env. This does not store the generated link.",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ShopeeAffiliateLinkRequest" }
            }
          }
        },
        responses: {
          201: {
            description: "Affiliate URL generated",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: {
                      type: "object",
                      properties: {
                        provider: { type: "string", example: "SHOPEE" },
                        originUrl: { type: "string" },
                        affiliateUrl: { type: "string", example: "https://s.shopee.vn/xxxx" },
                        subIds: {
                          type: "array",
                          items: { type: "string" },
                          example: ["user_<id>"]
                        },
                        commission: { $ref: "#/components/schemas/PublicCommission" }
                      }
                    }
                  }
                }
              }
            }
          },
          400: { description: "Invalid Shopee URL" },
          500: { description: "Shopee credentials not configured" }
        }
      }
    },
    "/api/shopee/product-offers": {
      get: {
        tags: ["Shopee"],
        summary: "Get Shopee product offers",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "keyword", in: "query", schema: { type: "string" }, example: "phone" },
          { name: "page", in: "query", schema: { type: "integer" }, example: 1 },
          { name: "limit", in: "query", schema: { type: "integer" }, example: 10 },
          { name: "sortType", in: "query", schema: { type: "integer" }, example: 5 },
          { name: "listType", in: "query", schema: { type: "integer" }, example: 0 }
        ],
        responses: {
          200: { description: "Product offers" }
        }
      }
    },
    "/api/wallet": {
      get: {
        tags: ["Wallet"],
        summary: "Get my wallet",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Wallet detail" }
        }
      }
    },
    "/api/wallet/banks": {
      get: {
        tags: ["Wallet"],
        summary: "Get supported bank list from VietQR",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Bank list" }
        }
      }
    },
    "/api/wallet/bank-accounts": {
      get: {
        tags: ["Wallet"],
        summary: "Get my bank accounts",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Bank accounts" }
        }
      },
      post: {
        tags: ["Wallet"],
        summary: "Create bank account",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BankAccountPayload" }
            }
          }
        },
        responses: {
          201: { description: "Bank account created" }
        }
      }
    },
    "/api/wallet/bank-accounts/{id}": {
      patch: {
        tags: ["Wallet"],
        summary: "Update bank account",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BankAccountPayload" }
            }
          }
        },
        responses: {
          200: { description: "Bank account updated" }
        }
      },
      delete: {
        tags: ["Wallet"],
        summary: "Delete bank account",
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          204: { description: "Bank account deleted" }
        }
      }
    }
  }
};
