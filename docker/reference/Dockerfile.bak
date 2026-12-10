# x86
FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

# 复制编译依赖资源
COPY ./dependent/ /root/dependent/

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
        git-lfs && \
    pip3 install lark-parser && \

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
    rm -rf /var/lib/apt/lists/* && \
    unset DEBIAN_FRONTEND && \

    # 移动依赖资源
    mv /root/dependent/ros/ /opt/ros/ && \
    mv /root/dependent/tros/ /opt/tros/ && \
    mv /root/dependent/x5/ /mnt/x5/ && \
    rm -rf /root/dependent/ && \
    # 调整编译依赖资源的权限
    chown -R sunrise:sunrise /opt/ros/ /opt/tros/ /mnt/x5/ && \
    chmod -R 755 /opt/ros/ /opt/tros/ /mnt/x5/ && \
    # 创建符号链接
    ln -s /mnt/x5/sysroot_docker/usr_x5/lib/aarch64-linux-gnu/libpython3.10.so /usr/lib/aarch64-linux-gnu/libpython3.10.so

# 设置工作目录
WORKDIR /home/sunrise

# 切换到root用户
USER root

