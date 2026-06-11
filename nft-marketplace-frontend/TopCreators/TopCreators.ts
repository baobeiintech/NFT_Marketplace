interface CreatorItem {
    seller: string;
    price: number;
}

export function getTopCreators(creators: CreatorItem[]) {
    const finalCreators: { seller: string; total: number }[] = [];

    // Gom NFT theo seller
    const finalResults = creators.reduce((index: any, item: CreatorItem) => {
        if (!index[item.seller]) index[item.seller] = [];
        index[item.seller].push(item);
        return index;
    }, {});

    // Tính tổng giá trị theo từng seller
    Object.entries(finalResults).forEach(([seller, items]: any) => {
        const total = items
            .map((nft: CreatorItem) => Number(nft.price))
            .reduce((prev: number, curr: number) => prev + curr, 0);

        finalCreators.push({ seller, total });
    });

    return finalCreators;
}
