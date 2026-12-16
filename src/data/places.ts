export type Place = {
  name: string;
  region: "Bắc Bộ" | "Trung Bộ" | "Nam Bộ";
  fact: string;
  climate: string;
  people: string;
};

export const PLACES: Place[] = [
  { name: "Hà Nội", region: "Bắc Bộ", fact: "Thủ đô, nằm bên sông Hồng.", climate: "Bốn mùa rõ, mùa đông se lạnh.", people: "Khoảng 8 triệu người." },
  { name: "Hải Phòng", region: "Bắc Bộ", fact: "Thành phố cảng phía đông bắc.", climate: "Nhiệt đới gió mùa, mưa nhiều về cuối hè.", people: "Khoảng 2 triệu người." },
  { name: "Lào Cai", region: "Bắc Bộ", fact: "Có đỉnh Fansipan, giáp Trung Quốc.", climate: "Vùng núi mát, Sa Pa lạnh về đông.", people: "Dưới 1 triệu người." },
  { name: "Quảng Ninh", region: "Bắc Bộ", fact: "Có vịnh Hạ Long.", climate: "Ven biển, mùa hè nóng ẩm.", people: "Khoảng 1,4 triệu người." },
  { name: "Ninh Bình", region: "Bắc Bộ", fact: "Có Tràng An và Tam Cốc.", climate: "Nóng ẩm, mưa tập trung hè–thu.", people: "Dưới 1 triệu người." },
  { name: "Thanh Hóa", region: "Bắc Bộ", fact: "Cửa ngõ Bắc Trung Bộ, có thành Nhà Hồ.", climate: "Nóng về hè, có gió Lào nhẹ phía tây.", people: "Khoảng 3,7 triệu người." },
  { name: "Nghệ An", region: "Trung Bộ", fact: "Quê Bác Hồ ở Kim Liên.", climate: "Gió Lào khô nóng về mùa hè.", people: "Khoảng 3,4 triệu người." },
  { name: "Thừa Thiên Huế", region: "Trung Bộ", fact: "Cố đô Huế bên sông Hương.", climate: "Mưa nhiều vào cuối năm.", people: "Khoảng 1,2 triệu người." },
  { name: "Đà Nẵng", region: "Trung Bộ", fact: "Thành phố biển, có bán đảo Sơn Trà.", climate: "Ít bão hơn các tỉnh lân cận, mưa thu–đông.", people: "Khoảng 1,2 triệu người." },
  { name: "Quảng Nam", region: "Trung Bộ", fact: "Có phố cổ Hội An và thánh địa Mỹ Sơn.", climate: "Mưa lớn mùa thu đông.", people: "Khoảng 1,5 triệu người." },
  { name: "Khánh Hòa", region: "Trung Bộ", fact: "Nha Trang là trung tâm du lịch biển.", climate: "Khô hơn, nắng nhiều.", people: "Khoảng 1,3 triệu người." },
  { name: "Lâm Đồng", region: "Trung Bộ", fact: "Đà Lạt trên cao nguyên.", climate: "Mát quanh năm nhờ độ cao.", people: "Khoảng 1,3 triệu người." },
  { name: "TP. Hồ Chí Minh", region: "Nam Bộ", fact: "Đô thị lớn nhất, bên sông Sài Gòn.", climate: "Hai mùa mưa – khô, nóng ẩm.", people: "Trên 9 triệu người." },
  { name: "Cần Thơ", region: "Nam Bộ", fact: "Trung tâm Đồng bằng sông Cửu Long.", climate: "Nóng ẩm, lũ mùa nước nổi.", people: "Khoảng 1,3 triệu người." },
  { name: "An Giang", region: "Nam Bộ", fact: "Có núi Sam và vùng Bảy Núi.", climate: "Nóng, chịu ảnh hưởng lũ Mekong.", people: "Khoảng 1,9 triệu người." },
  { name: "Kiên Giang", region: "Nam Bộ", fact: "Có Phú Quốc và Hà Tiên.", climate: "Nóng ẩm, đảo mưa theo gió mùa.", people: "Khoảng 1,7 triệu người." },
  { name: "Cà Mau", region: "Nam Bộ", fact: "Mũi cực Nam của đất liền.", climate: "Nóng ẩm, rừng ngập mặn.", people: "Khoảng 1,2 triệu người." },
  { name: "Đồng Nai", region: "Nam Bộ", fact: "Có vườn quốc gia Cát Tiên.", climate: "Nóng ẩm, mưa hè.", people: "Khoảng 3,2 triệu người." },
];

export const REGIONS = ["Bắc Bộ", "Trung Bộ", "Nam Bộ"] as const;
