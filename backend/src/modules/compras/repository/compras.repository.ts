/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../core/prisma/prisma.service.js';

@Injectable()
export class ComprasRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string) {
    return this.prisma.compra.findMany({
      where: { userId },
      include: { itens: { include: { product: true } }, account: { select: { id: true, name: true } } },
      orderBy: { dataCompra: 'desc' },
    });
  }

  async findById(userId: string, id: string) {
    return this.prisma.compra.findFirst({
      where: { id, userId },
      include: { itens: { include: { product: true } }, account: { select: { id: true, name: true } } },
    });
  }

  async create(userId: string, data: Omit<Prisma.CompraUncheckedCreateInput, 'userId' | 'itens'>, itens: any[]) {
    return this.prisma.compra.create({
      data: {
        ...data,
        userId,
        itens: { create: itens },
      },
      include: { itens: true },
    });
  }

  async update(userId: string, id: string, data: Prisma.CompraUncheckedUpdateInput) {
    return this.prisma.compra.updateMany({ where: { id, userId }, data });
  }

  async replaceItens(userId: string, id: string, itens: any[], total: number) {
    return this.prisma.$transaction(async (tx) => {
      await tx.compraItem.deleteMany({ where: { compraId: id, compra: { userId } } });
      if (itens.length > 0) {
        await tx.compraItem.createMany({
          data: itens.map(i => ({ ...i, compraId: id })),
        });
      }
      await tx.compra.updateMany({ where: { id, userId }, data: { totalAmount: total } });
    });
  }

  async remove(userId: string, id: string) {
    return this.prisma.compra.deleteMany({ where: { id, userId } });
  }
}
