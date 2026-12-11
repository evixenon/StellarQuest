# x86
FROM ubuntu:22.04

ARG DEBIAN_FRONTEND=noninteractive

RUN apt update && \
    apt install -y --no-install-recommends \
        # 交叉编译工具链
        gcc-aarch64-linux-gnu \
        g++-aarch64-linux-gnu \
        binutils-aarch64-linux-gnu \
        # 构建工具
        make \
        cmake \
        ninja-build \
        # 依赖库
        # 镜像编译
        build-essential ccache \
        bison flex bc kmod libssl-dev zlib1g-dev device-tree-compiler \
        lz4 openssl cryptsetup-bin android-sdk-libsparse-utils \
        # 其他工具
        ca-certificates \
        gnupg \
        python3 \
        python3-pip \
        adduser \
        sudo \
        openssh-client \
        curl \
        git \
        wget \
        zsh \
        gnupg \
        lsb-release \
        pkg-config \
        rsync \
        git-lfs && \
    pip3 install lark-parser && \
    pip3 install lark-parser 'cryptography==40.0.2' && \

    # 创建sunrise用户
    groupadd -f sudo && \
    adduser --disabled-password --gecos "" sunrise && \
    usermod -aG sudo sunrise && \
    # 创建sunrise用户的home目录
    mkdir -p /home/sunrise && \
    chown -R sunrise:sunrise /home/sunrise && \

    # 配置ros2库
    export ROS_APT_SOURCE_VERSION=$(curl -s https://api.github.com/repos/ros-infrastructure/ros-apt-source/releases/latest | grep -F "tag_name" | awk -F\" '{print $4}') && \
    curl -L -o /tmp/ros2-apt-source.deb "https://github.com/ros-infrastructure/ros-apt-source/releases/download/${ROS_APT_SOURCE_VERSION}/ros2-apt-source_${ROS_APT_SOURCE_VERSION}.$(lsb_release -sc)_all.deb" && \
    apt install -y /tmp/ros2-apt-source.deb && \
    rm -f /tmp/ros2-apt-source.deb && \
    # 安装colcon工具
    apt update && \
    apt install -y --no-install-recommends python3-colcon-common-extensions python3-colcon-mixin && \
    colcon mixin add default https://raw.githubusercontent.com/colcon/colcon-mixin-repository/master/index.yaml && \
    colcon mixin update default && \
    # 清理apt缓存
    apt clean && \
    rm -rf /var/lib/apt/lists/*

# 复制编译依赖资源并调整权限
COPY --chown=sunrise:sunrise --chmod=755 dependent/ros/ /opt/ros/
COPY --chown=sunrise:sunrise --chmod=755 dependent/tros/ /opt/tros/
COPY --chown=sunrise:sunrise --chmod=755 dependent/x5/ /mnt/x5/
# 默认加载环境
RUN printf '\n%s\n' 'source /opt/tros/humble/setup.zsh' >> /etc/zsh/zshrc && \
    printf '\n%s\n' 'source /opt/tros/humble/setup.bash' >> /etc/bash.bashrc
# 复制并解压工具链
ADD dependent/arm-gnu-toolchain-11.3.rel1-x86_64-aarch64-none-linux-gnu.tar.gz /opt/

# 创建符号链接
RUN ln -s /mnt/x5/sysroot_docker/usr_x5/lib/aarch64-linux-gnu/libpython3.10.so /usr/lib/aarch64-linux-gnu/libpython3.10.so

# 设置工作目录
WORKDIR /home/sunrise

# 切换到root用户
USER root

